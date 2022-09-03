// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// level 9 - become king and then make it so nobody else can claim the throne
// the trick is that the contract tries to send eth back to the old king
// if the old king is a contract that reverts on receive, nobody can ever become king again

contract King {
    address king;
    uint public prize;
    address public owner;

    constructor() payable {
        owner = msg.sender;
        king = msg.sender;
        prize = msg.value;
    }

    receive() external payable {
        require(msg.value >= prize || msg.sender == owner);
        payable(king).transfer(msg.value);
        king = msg.sender;
        prize = msg.value;
    }

    function _king() public view returns (address) {
        return king;
    }
}
