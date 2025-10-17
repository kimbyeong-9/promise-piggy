// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {TimeLockedPiggyBank} from "../src/TimeLockedPiggyBank.sol";

contract DeployScript is Script {
    function run() external returns (TimeLockedPiggyBank) {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");

        vm.startBroadcast(deployerPrivateKey);

        TimeLockedPiggyBank piggyBank = new TimeLockedPiggyBank();

        console.log("TimeLockedPiggyBank deployed at:", address(piggyBank));

        vm.stopBroadcast();

        return piggyBank;
    }
}
