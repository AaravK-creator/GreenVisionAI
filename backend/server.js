import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/trees/mint", (req, res) => {
  const { name, species, location, ownerWallet } = req.body;

  if (!name || !species || !location || !ownerWallet) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  res.json({
    message: `Tree NFT minted successfully for ${name}!`,
    data: { name, species, location, ownerWallet },
  });
});

app.listen(5000, () => console.log("✅ Backend running on http://localhost:5000"));
