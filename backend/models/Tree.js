// backend/models/Tree.js
import mongoose from "mongoose";

const treeSchema = new mongoose.Schema({
  name: String,
  location: String,
  species: String,
  plantedDate: Date,
  carbonOffset: Number,
  imageUrl: String,
  ownerWallet: String,
  // NFT fields
  nftTokenId: String,
  nftTxHash: String,
  metadataURI: String,
  growthStage: { type: String, default: "seedling" }
});

export default mongoose.model("Tree", treeSchema);