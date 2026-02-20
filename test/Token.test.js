// TelescaToken Unit Tests
// Usage: npx hardhat test

const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TelescaTechnology Token", function () {

    let token;
    let owner;
    let addr1;
    let addr2;

    beforeEach(async function () {
        const Token = await ethers.getContractFactory("Token");
        [owner, addr1, addr2] = await ethers.getSigners();
        token = await Token.deploy();
        await token.deployed();
    });

    describe("Deployment", function () {
        it("Should set the correct token name", async function () {
            expect(await token.name()).to.equal("TelescaTechnology");
        });

        it("Should set the correct symbol", async function () {
            expect(await token.symbol()).to.equal("A&T");
        });

        it("Should set 18 decimals", async function () {
            expect(await token.decimals()).to.equal(18);
        });

        it("Should assign total supply to deployer", async function () {
            const totalSupply = await token.totalSupply();
            const ownerBalance = await token.balances(owner.address);
            expect(ownerBalance).to.equal(totalSupply);
        });

        it("Should have 10 million total supply", async function () {
            const totalSupply = await token.totalSupply();
            const expected = ethers.utils.parseEther("10000000");
            expect(totalSupply).to.equal(expected);
        });
    });

    describe("Transfers", function () {
        it("Should transfer tokens between accounts", async function () {
            const amount = ethers.utils.parseEther("1000");
            await token.transfer(addr1.address, amount);
            expect(await token.balances(addr1.address)).to.equal(amount);
        });

        it("Should fail if sender has insufficient balance", async function () {
            const amount = ethers.utils.parseEther("1");
            await expect(
                token.connect(addr1).transfer(owner.address, amount)
            ).to.be.revertedWith("balance too low");
        });
    });

    describe("Approvals", function () {
        it("Should approve token spending", async function () {
            const amount = ethers.utils.parseEther("5000");
            await token.approve(addr1.address, amount);
            expect(await token.allowance(owner.address, addr1.address)).to.equal(amount);
        });

        it("Should transfer tokens using transferFrom", async function () {
            const amount = ethers.utils.parseEther("500");
            await token.approve(addr1.address, amount);
            await token.connect(addr1).transferFrom(owner.address, addr2.address, amount);
            expect(await token.balances(addr2.address)).to.equal(amount);
        });
    });
});
