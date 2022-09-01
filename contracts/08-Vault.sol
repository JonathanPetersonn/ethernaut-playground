// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// level 8 - "private" doesn't mean secret on the blockchain
// all storage is publicly readable, you just use getStorageAt to read it
// private only means other contracts can't read it, not that humans can't

contract Vault {
    bool public locked;
    bytes32 private password;

    constructor(bytes32 _password) {
        locked = true;
        password = _password;
    }

    function unlock(bytes32 _password) public {
        if (password == _password) {
            locked = false;
        }
    }
}
