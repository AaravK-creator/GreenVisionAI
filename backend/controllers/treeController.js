import { mintNFT } from "../services/blockchainService.js";

export const mintTreeNFT = async (req, res) => {
  try {
    const { recipient, tokenURI } = req.body;

    if (!recipient || !tokenURI)
      return res.status(400).json({ error: "Missing recipient or tokenURI" });

    const txHash = await mintNFT(recipient, tokenURI);
    res.json({ message: "NFT Minted Successfully", transactionHash: txHash });
  } catch (error) {
    console.error("Mint error:", error);
    res.status(500).json({ error: error.message });
  }
};
