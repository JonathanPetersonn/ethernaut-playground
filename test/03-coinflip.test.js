const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Level 3 - CoinFlip", function () {
  let coinFlip, attack;

  beforeEach(async function () {
    const CoinFlip = await ethers.getContractFactory("CoinFlip");
    coinFlip = await CoinFlip.deploy();
    await coinFlip.deployed();

    const Attack = await ethers.getContractFactory("CoinFlipAttack");
    attack = await Attack.deploy(coinFlip.address);
    await attack.deployed();
  });

  it("should win 10 flips in a row using the attacker contract", async function () {
    // each tx gets its own block in hardhat so we can just loop
    for (let i = 0; i < 10; i++) {
      await attack.attack();
    }

    expect(await coinFlip.consecutiveWins()).to.equal(10);
  });
});
