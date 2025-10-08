import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

export default function App() {
  const [account, setAccount] = useState(null);
  const [recipient, setRecipient] = useState("");
  const [tokenURI, setTokenURI] = useState("");
  const [history, setHistory] = useState([]);

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error("Install MetaMask first!");
      return;
    }
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    setAccount(accounts[0]);
    toast.success("Wallet Connected!");
  };

  const handleMint = async () => {
    if (!recipient || !tokenURI) {
      toast.error("Fill both fields!");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/tree/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipient, tokenURI }),
      });
      const data = await res.json();
      if (data.transactionHash) {
        toast.success("NFT Minted Successfully!");
        setHistory([{ hash: data.transactionHash, uri: tokenURI, time: new Date().toLocaleTimeString() }, ...history]);
      } else toast.error("Mint failed");
    } catch {
      toast.error("Server not reachable!");
    }
  };

  return (
    <div className="app-container">
      <ToastContainer position="top-right" autoClose={2000} />

      {/* Background circles */}
      <div className="bg-circle bg-circle-1"></div>
      <div className="bg-circle bg-circle-2"></div>

      {/* Main Card */}
      <div className="card">
        <h1>🌿 Digital Twin NFT Dashboard</h1>

        {!account ? (
          <button onClick={connectWallet} className="connect-btn">Connect Wallet 🦊</button>
        ) : (
          <p style={{ textAlign: "center", color: "#d1d5db", marginBottom: "1rem" }}>
            Connected: <span style={{ color: "#22c55e", fontFamily: "monospace" }}>{account.slice(0, 10)}...</span>
          </p>
        )}

        <input placeholder="Recipient Address" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
        <input placeholder="Token URI (https://example.com/nft.json)" value={tokenURI} onChange={(e) => setTokenURI(e.target.value)} />
        <button onClick={handleMint} className="mint-btn">Mint NFT 🌱</button>
      </div>

      {/* Mint History */}
      {history.length > 0 && (
        <div className="history-card">
          <h2>🌳 Mint History</h2>
          {history.map((h, i) => (
            <div key={i} className="history-item">
              <p><strong>Tx:</strong> {h.hash.slice(0, 25)}...</p>
              <p><strong>URI:</strong> {h.uri}</p>
              <p>{h.time}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
