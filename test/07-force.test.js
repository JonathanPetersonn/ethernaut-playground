const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Level 7 - Force", function () {
  it("should force eth into a contract with no receive function", async function () {
    const Force = await ethers.getContractFactory("Force");
    const force = await Force.deploy();
    await force.deployed();

    // contract starts with 0 balance and has no way to receive eth... or does it?
    expect(await ethers.provider.getBalance(force.address)).to.equal(0);

    const Attack = await ethers.getContractFactory("ForceAttack");
    const attack = await Attack.deploy();
    await attack.deployed();

    // selfdestruct sends all eth to target no matter what
    await attack.attack(force.address, {
      value: ethers.utils.parseEther("0.001"),
    });

    expect(await ethers.provider.getBalance(force.address)).to.equal(
      ethers.utils.parseEther("0.001")
    );
  });
});
