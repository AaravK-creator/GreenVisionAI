const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("🚀 Deploying contracts with account:", deployer.address);

  const TreeNFT = await hre.ethers.getContractFactory("TreeNFT");
  const treeNFT = await TreeNFT.deploy(); // 👈 No arguments

  await treeNFT.waitForDeployment();

  console.log("✅ TreeNFT deployed successfully!");
  console.log("📦 Contract Address:", await treeNFT.getAddress());
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
