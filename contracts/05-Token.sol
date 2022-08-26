// SPDX-License-Identifier: MIT
pragma solidity ^0.6.0;

// level 5 - integer underflow!!! this is why safeMath exists
// if you transfer more tokens than you have, the balance wraps around to a huge number
// only works on solidity <0.8 because 0.8+ has built-in overflow checks

contract Token {
    mapping(address => uint) balances;
    uint public totalSupply;

    constructor(uint _initialSupply) public {
        balances[msg.sender] = totalSupply = _initialSupply;
    }

    function transfer(address _to, uint _value) public returns (bool) {
        require(balances[msg.sender] - _value >= 0);
        balances[msg.sender] -= _value;
        balances[_to] += _value;
        return true;
    }

    function balanceOf(address _owner) public view returns (uint balance) {
        return balances[_owner];
    }
}
