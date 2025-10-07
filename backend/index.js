import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// POST route
app.post("/api/trees/mint", (req, res) => {
  console.log("Request body:", req.body);
  res.json({ message: "NFT minted successfully!", data: req.body });
});

// Start server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:${PORT}");
});