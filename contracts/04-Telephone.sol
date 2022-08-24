// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// level 4 - tx.origin vs msg.sender
// if you call through another contract, tx.origin is you but msg.sender is the contract
// so the check (tx.origin != msg.sender) passes

contract Telephone {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function changeOwner(address _owner) public {
        if (tx.origin != msg.sender) {
            owner = _owner;
        }
    }
}
