
import Tree from "../models/Tree.js";
import { mintTree } from "../services/blockchainService.js";

export const mintTreeHandler = async (req, res) => {
  try {
    const { name, species, location, ownerWallet } = req.body;
    if (!ownerWallet) {
      return res.status(400).json({ message: "ownerWallet required (recipient address)" });
    }

    
    const treeDoc = new Tree({
      name,
      species,
      location,
      plantedDate: new Date(),
      ownerWallet,
    });
    const saved = await treeDoc.save();

    
    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";
    const tokenURI = `${backendUrl}/api/trees/${saved._id}/metadata`;

    
    const result = await mintTree(ownerWallet, tokenURI);

    
    saved.nftTokenId = result.tokenId;
    saved.nftTxHash = result.txHash;
    saved.metadataURI = tokenURI;
    await saved.save();

    return res.json({ message: "Minted", tree: saved, blockchain: result });
  } catch (err) {
    console.error("mintTreeHandler error:", err);
    return res.status(500).json({ message: err.message });
  }
};


export const getMetadata = async (req, res) => {
  try {
    const tree = await Tree.findById(req.params.id);
    if (!tree) {
      return res.status(404).json({ message: "Tree not found" });
    }

    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";
    const metadata = {
      name: tree.name || `Tree #${tree._id}`,
      description: `${tree.species} planted at ${tree.location}`,
      image: tree.imageUrl || `${backendUrl}/images/default-tree.png`,
      attributes: [
        { trait_type: "Species", value: tree.species },
        { trait_type: "Planted Date", value: tree.plantedDate?.toISOString() },
        { trait_type: "CO2 Offset (kg)", value: tree.carbonOffset || 0 },
        { trait_type: "Growth Stage", value: tree.growthStage || "seedling" },
      ],
    };

    res.json(metadata);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};