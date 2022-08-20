// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// level 0 - just the tutorial, nothing to exploit here
// you literally just call the methods it tells you to in the console lol

contract HelloEthernaut {
    string public info = "You will find what you need in info1().";

    function info1() public pure returns (string memory) {
        return "Try info2(), but with \"hello\" as a parameter.";
    }

    function info2(string memory param) public pure returns (string memory) {
        if (keccak256(abi.encodePacked(param)) == keccak256(abi.encodePacked("hello"))) {
            return "The property infoNum holds the number of the next info method to call.";
        }
        return "Wrong parameter.";
    }

    uint8 public infoNum = 42;

    function info42() public pure returns (string memory) {
        return "theMethodName is the name of the next method.";
    }

    function theMethodName() public pure returns (string memory) {
        return "The method name is the password.";
    }

    string public password = "ethernaut0";

    function authenticate(string memory passkey) public view {
        require(keccak256(abi.encodePacked(passkey)) == keccak256(abi.encodePacked(password)),
            "Wrong password!");
        // in the real ethernaut this would mark the level as complete
    }
}
