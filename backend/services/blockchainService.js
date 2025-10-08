import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { ethers } from "ethers";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const TreeNFT = JSON.parse(
  fs.readFileSync(
    path.resolve(__dirname, "../../blockchain/artifacts/contracts/TreeNFT.sol/TreeNFT.json"),
    "utf8"
  )
);


const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");


const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; // ⚠️ store securely in .env
const wallet = new ethers.Wallet(privateKey, provider);


const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const contract = new ethers.Contract(contractAddress, TreeNFT.abi, wallet);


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
