// TelescaToken Deployment Script
// Usage: npx hardhat run scripts/deploy.js --network bsc

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    const balance = await deployer.getBalance();
    console.log("Account balance:", ethers.utils.formatEther(balance), "BNB");

    const Token = await ethers.getContractFactory("Token");
    const token = await Token.deploy();
    await token.deployed();

    console.log("TelescaTechnology (A&T) deployed to:", token.address);
    console.log("Total Supply:", ethers.utils.formatEther(await token.totalSupply()), "A&T");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
