import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { ethers } from "ethers";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load the compiled contract JSON (no assert syntax)
const TreeNFT = JSON.parse(
  fs.readFileSync(
    path.resolve(__dirname, "../../blockchain/artifacts/contracts/TreeNFT.sol/TreeNFT.json"),
    "utf8"
  )
);

// ✅ Set provider and signer (make sure Hardhat node or MetaMask is running)
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// Replace this with the first account from Hardhat or your MetaMask private key
const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; // ⚠️ store securely in .env
const wallet = new ethers.Wallet(privateKey, provider);

// ✅ Replace with your deployed contract address
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const contract = new ethers.Contract(contractAddress, TreeNFT.abi, wallet);

// --- Example function to mint a new NFT ---
export const mintNFT = async (recipient, tokenURI) => {
  try {
    const tx = await contract.mintTreeNFT(recipient, tokenURI);
    await tx.wait();
    console.log("NFT Minted:", tx.hash);
    return tx.hash;
  } catch (error) {
    console.error("Error minting NFT:", error);
    throw error;
  }
};
