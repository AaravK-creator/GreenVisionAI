import React, { useState } from "react";
import axios from "axios";

const TreeMintForm = () => {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMint = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage("");

      if (!window.ethereum) {
        alert("MetaMask not detected!");
        setLoading(false);
        return;
      }

      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const walletAddress = accounts[0];

      const treeData = { name, species, location, ownerWallet: walletAddress };
      const response = await axios.post("http://localhost:5000/api/trees/mint", treeData);

      setMessage(response.data.message);

      setName("");
      setSpecies("");
      setLocation("");
    } catch (err) {
      console.error(err);
      setMessage("Error minting tree NFT.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mint-form">
      <h2>🌱 Mint Your Tree NFT</h2>
      <form onSubmit={handleMint}>
        <input type="text" placeholder="Tree Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Species" value={species} onChange={(e) => setSpecies(e.target.value)} required />
        <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />
        <button type="submit" className="mint-btn" disabled={loading}>{loading ? "Minting..." : "Mint Tree NFT"}</button>
      </form>
      {message && <p style={{ marginTop: "15px", color: "white" }}>{message}</p>}
    </div>
  );
};

export default TreeMintForm;
