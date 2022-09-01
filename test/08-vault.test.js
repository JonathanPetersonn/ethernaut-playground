const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Level 8 - Vault", function () {
  it("should read the 'private' password from storage and unlock", async function () {
    const password = ethers.utils.formatBytes32String("s3cretP4ss!");
    const Vault = await ethers.getContractFactory("Vault");
    const vault = await Vault.deploy(password);
    await vault.deployed();

    expect(await vault.locked()).to.equal(true);

    // "private" just means other contracts can't access it
    // but we can read any storage slot directly
    // slot 0 = bool locked
    // slot 1 = bytes32 password
    const storedPassword = await ethers.provider.getStorageAt(vault.address, 1);

    await vault.unlock(storedPassword);

    expect(await vault.locked()).to.equal(false);
  });
});
