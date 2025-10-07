import express from "express";
import { mintTreeNFT } from "../controllers/treeController.js";

const router = express.Router();

// POST /api/tree/mint
router.post("/mint", mintTreeNFT);

export default router;
