import express from "express";
import { mintTreeNFT } from "../controllers/treeController.js";

const router = express.Router();

router.post("/mint", mintTreeNFT);

export default router;
