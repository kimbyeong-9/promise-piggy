// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {TimeLockedPiggyBank} from "../src/TimeLockedPiggyBank.sol";

contract TimeLockedPiggyBankTest is Test {
    TimeLockedPiggyBank public piggyBank;

    address public user1 = makeAddr("user1");
    address public user2 = makeAddr("user2");

    uint256 constant INITIAL_BALANCE = 10 ether;
    uint256 constant LOCK_TIME = 1 days;

    event Deposited(address indexed user, uint256 amount, uint256 newUnlockAt);
    event Withdrawn(address indexed user, uint256 amount);

    function setUp() public {
        piggyBank = new TimeLockedPiggyBank();
        vm.deal(user1, INITIAL_BALANCE);
        vm.deal(user2, INITIAL_BALANCE);
    }

    /*//////////////////////////////////////////////////////////////
                            DEPOSIT TESTS
    //////////////////////////////////////////////////////////////*/

    function test_Deposit_Success() public {
        uint256 depositAmount = 1 ether;

        vm.startPrank(user1);

        uint256 expectedUnlockTime = block.timestamp + LOCK_TIME;

        vm.expectEmit(true, false, false, true);
        emit Deposited(user1, depositAmount, expectedUnlockTime);

        piggyBank.deposit{value: depositAmount}(LOCK_TIME);

        assertEq(piggyBank.balance(user1), depositAmount);
        assertEq(piggyBank.unlockAt(user1), expectedUnlockTime);

        vm.stopPrank();
    }

    function test_Deposit_MultipleDeposits() public {
        vm.startPrank(user1);

        // First deposit
        piggyBank.deposit{value: 1 ether}(LOCK_TIME);
        uint256 firstUnlockTime = piggyBank.unlockAt(user1);

        // Second deposit with same lock time
        piggyBank.deposit{value: 2 ether}(LOCK_TIME);

        assertEq(piggyBank.balance(user1), 3 ether);
        // Lock time should not change if new time is not further
        assertEq(piggyBank.unlockAt(user1), firstUnlockTime);

        vm.stopPrank();
    }

    function test_Deposit_ExtendLockTime() public {
        vm.startPrank(user1);

        // First deposit with 1 day lock
        piggyBank.deposit{value: 1 ether}(1 days);
        uint256 firstUnlockTime = piggyBank.unlockAt(user1);

        // Second deposit with 2 days lock (should extend)
        piggyBank.deposit{value: 1 ether}(2 days);
        uint256 secondUnlockTime = piggyBank.unlockAt(user1);

        assertTrue(secondUnlockTime > firstUnlockTime);
        assertEq(piggyBank.balance(user1), 2 ether);

        vm.stopPrank();
    }

    function test_Deposit_RevertIf_NoEthSent() public {
        vm.startPrank(user1);

        vm.expectRevert(TimeLockedPiggyBank.NoEthSent.selector);
        piggyBank.deposit{value: 0}(LOCK_TIME);

        vm.stopPrank();
    }

    function test_Deposit_DifferentUsers() public {
        // User1 deposits
        vm.prank(user1);
        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        // User2 deposits
        vm.prank(user2);
        piggyBank.deposit{value: 2 ether}(LOCK_TIME);

        assertEq(piggyBank.balance(user1), 1 ether);
        assertEq(piggyBank.balance(user2), 2 ether);
    }

    /*//////////////////////////////////////////////////////////////
                            WITHDRAW TESTS
    //////////////////////////////////////////////////////////////*/

    function test_Withdraw_Success() public {
        vm.startPrank(user1);

        // Deposit
        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        // Fast forward time
        vm.warp(block.timestamp + LOCK_TIME + 1);

        uint256 balanceBefore = user1.balance;

        vm.expectEmit(true, false, false, true);
        emit Withdrawn(user1, 1 ether);

        piggyBank.withdraw(1 ether);

        assertEq(piggyBank.balance(user1), 0);
        assertEq(user1.balance, balanceBefore + 1 ether);

        vm.stopPrank();
    }

    function test_Withdraw_PartialWithdraw() public {
        vm.startPrank(user1);

        // Deposit 3 ETH
        piggyBank.deposit{value: 3 ether}(LOCK_TIME);

        // Fast forward time
        vm.warp(block.timestamp + LOCK_TIME + 1);

        // Withdraw 1 ETH
        piggyBank.withdraw(1 ether);
        assertEq(piggyBank.balance(user1), 2 ether);

        // Withdraw another 1 ETH
        piggyBank.withdraw(1 ether);
        assertEq(piggyBank.balance(user1), 1 ether);

        vm.stopPrank();
    }

    function test_Withdraw_RevertIf_StillLocked() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        uint256 unlockTime = piggyBank.unlockAt(user1);

        vm.expectRevert(
            abi.encodeWithSelector(TimeLockedPiggyBank.StillLocked.selector, unlockTime)
        );
        piggyBank.withdraw(1 ether);

        vm.stopPrank();
    }

    function test_Withdraw_RevertIf_InvalidAmount() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);
        vm.warp(block.timestamp + LOCK_TIME + 1);

        vm.expectRevert(TimeLockedPiggyBank.InvalidAmount.selector);
        piggyBank.withdraw(0);

        vm.stopPrank();
    }

    function test_Withdraw_RevertIf_InsufficientBalance() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);
        vm.warp(block.timestamp + LOCK_TIME + 1);

        vm.expectRevert(
            abi.encodeWithSelector(
                TimeLockedPiggyBank.InsufficientBalance.selector,
                2 ether,
                1 ether
            )
        );
        piggyBank.withdraw(2 ether);

        vm.stopPrank();
    }

    /*//////////////////////////////////////////////////////////////
                            VIEW FUNCTION TESTS
    //////////////////////////////////////////////////////////////*/

    function test_TimeLeft_BeforeUnlock() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        uint256 timeLeft = piggyBank.timeLeft(user1);
        assertEq(timeLeft, LOCK_TIME);

        // Advance half way
        vm.warp(block.timestamp + LOCK_TIME / 2);
        timeLeft = piggyBank.timeLeft(user1);
        assertEq(timeLeft, LOCK_TIME / 2);

        vm.stopPrank();
    }

    function test_TimeLeft_AfterUnlock() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        vm.warp(block.timestamp + LOCK_TIME + 1);

        uint256 timeLeft = piggyBank.timeLeft(user1);
        assertEq(timeLeft, 0);

        vm.stopPrank();
    }

    function test_IsLocked() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 1 ether}(LOCK_TIME);

        assertTrue(piggyBank.isLocked(user1));

        vm.warp(block.timestamp + LOCK_TIME + 1);

        assertFalse(piggyBank.isLocked(user1));

        vm.stopPrank();
    }

    function test_GetUserInfo() public {
        vm.startPrank(user1);

        piggyBank.deposit{value: 5 ether}(LOCK_TIME);

        (uint256 userBalance, uint256 userUnlockAt) = piggyBank.getUserInfo(user1);

        assertEq(userBalance, 5 ether);
        assertEq(userUnlockAt, block.timestamp + LOCK_TIME);

        vm.stopPrank();
    }

    /*//////////////////////////////////////////////////////////////
                            FUZZ TESTS
    //////////////////////////////////////////////////////////////*/

    function testFuzz_Deposit(uint256 amount, uint256 lockSeconds) public {
        vm.assume(amount > 0 && amount <= INITIAL_BALANCE);
        vm.assume(lockSeconds > 0 && lockSeconds <= 365 days);

        vm.deal(user1, amount);
        vm.prank(user1);

        piggyBank.deposit{value: amount}(lockSeconds);

        assertEq(piggyBank.balance(user1), amount);
        assertEq(piggyBank.unlockAt(user1), block.timestamp + lockSeconds);
    }

    function testFuzz_WithdrawAfterUnlock(uint256 amount, uint256 lockSeconds) public {
        vm.assume(amount > 0 && amount <= INITIAL_BALANCE);
        vm.assume(lockSeconds > 0 && lockSeconds <= 365 days);

        vm.startPrank(user1);
        vm.deal(user1, amount);

        piggyBank.deposit{value: amount}(lockSeconds);

        vm.warp(block.timestamp + lockSeconds + 1);

        piggyBank.withdraw(amount);

        assertEq(piggyBank.balance(user1), 0);

        vm.stopPrank();
    }
}
