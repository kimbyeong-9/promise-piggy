// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title TimeLockedPiggyBank
 * @notice A piggy bank contract where users can deposit ETH with a time lock
 * @dev Implements CEI pattern to prevent reentrancy attacks
 */
contract TimeLockedPiggyBank {
    // State variables
    mapping(address => uint256) public balance;   // User's deposited ETH balance
    mapping(address => uint256) public unlockAt;  // Unix timestamp when funds can be withdrawn

    // Events
    event Deposited(address indexed user, uint256 amount, uint256 newUnlockAt);
    event Withdrawn(address indexed user, uint256 amount);

    // Errors
    error NoEthSent();
    error StillLocked(uint256 unlockTime);
    error InvalidAmount();
    error InsufficientBalance(uint256 requested, uint256 available);
    error TransferFailed();

    /**
     * @notice Deposit ETH and set/extend lock time
     * @param lockSeconds Number of seconds to lock funds from now
     * @dev Lock time can only be extended, not shortened
     */
    function deposit(uint256 lockSeconds) external payable {
        if (msg.value == 0) revert NoEthSent();

        uint256 newUnlock = block.timestamp + lockSeconds;

        // Only extend lock time if new time is further in the future
        if (newUnlock > unlockAt[msg.sender]) {
            unlockAt[msg.sender] = newUnlock;
        }

        balance[msg.sender] += msg.value;

        emit Deposited(msg.sender, msg.value, unlockAt[msg.sender]);
    }

    /**
     * @notice Withdraw funds after lock time has passed
     * @param amount Amount of ETH to withdraw (in wei)
     * @dev Supports partial withdrawals. Uses CEI pattern for security.
     */
    function withdraw(uint256 amount) external {
        // Checks
        if (block.timestamp < unlockAt[msg.sender]) {
            revert StillLocked(unlockAt[msg.sender]);
        }
        if (amount == 0) revert InvalidAmount();
        if (amount > balance[msg.sender]) {
            revert InsufficientBalance(amount, balance[msg.sender]);
        }

        // Effects
        balance[msg.sender] -= amount;

        // Interactions
        (bool success, ) = payable(msg.sender).call{value: amount}("");
        if (!success) revert TransferFailed();

        emit Withdrawn(msg.sender, amount);
    }

    /**
     * @notice Get remaining lock time for a user
     * @param user Address to check
     * @return Seconds remaining until unlock (0 if already unlocked)
     */
    function timeLeft(address user) external view returns (uint256) {
        if (block.timestamp >= unlockAt[user]) {
            return 0;
        }
        return unlockAt[user] - block.timestamp;
    }

    /**
     * @notice Check if user's funds are currently locked
     * @param user Address to check
     * @return True if funds are locked, false otherwise
     */
    function isLocked(address user) external view returns (bool) {
        return block.timestamp < unlockAt[user];
    }

    /**
     * @notice Get user's balance and unlock time
     * @param user Address to check
     * @return userBalance User's deposited balance
     * @return userUnlockAt Unix timestamp of unlock time
     */
    function getUserInfo(address user) external view returns (uint256 userBalance, uint256 userUnlockAt) {
        return (balance[user], unlockAt[user]);
    }
}
