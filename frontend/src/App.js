import React, { useState } from "react";
import { motion } from "framer-motion";
import { ethers } from "ethers";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [account, setAccount] = useState(null);
  const [recipient, setRecipient] = useState("");
  const [tokenURI, setTokenURI] = useState("");
  const [history, setHistory] = useState([]);

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        toast.error("Install MetaMask first!");
        return;
      }
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
      toast.success("Wallet Connected!");
    } catch (err) {
      toast.error("Failed to connect wallet");
    }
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
        setHistory([
          {
            hash: data.transactionHash,
            uri: tokenURI,
            time: new Date().toLocaleTimeString(),
          },
          ...history,
        ]);
      } else toast.error("Mint failed");
    } catch {
      toast.error("Server not reachable!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <ToastContainer position="top-right" autoClose={2000} />
      
      {/* Background Effects */}
      <motion.div
        className="absolute w-[800px] h-[800px] bg-green-500/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ top: "-200px", left: "-300px" }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] bg-emerald-400/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
        style={{ bottom: "-200px", right: "-200px" }}
      />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 shadow-2xl w-[90%] max-w-xl"
      >
        <h1 className="text-4xl font-bold text-center mb-6 text-green-400">
          🌿 Digital Twin NFT Dashboard
        </h1>

        {!account ? (
          <button
            onClick={connectWallet}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-2xl transition-all shadow-lg"
          >
            Connect Wallet 🦊
          </button>
        ) : (
          <p className="text-center text-gray-300 mb-4">
            Connected:{" "}
            <span className="text-green-400 font-mono">
              {account.slice(0, 10)}...
            </span>
          </p>
        )}

        <div className="space-y-3">
          <input
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Recipient Address"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
          <input
            className="w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Token URI (https://example.com/nft.json)"
            value={tokenURI}
            onChange={(e) => setTokenURI(e.target.value)}
          />
          <button
            onClick={handleMint}
            className="w-full bg-gradient-to-r from-green-400 to-emerald-600 hover:from-green-500 hover:to-emerald-700 text-white font-semibold py-3 rounded-2xl transition-all shadow-lg"
          >
            Mint NFT 🌱
          </button>
        </div>
      </motion.div>

      {/* History */}
      {history.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 w-[90%] max-w-xl bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 shadow-xl"
        >
          <h2 className="text-2xl font-semibold text-green-400 mb-3 text-center">
            🌳 Mint History
          </h2>
          <ul className="space-y-2 text-sm text-gray-300">
            {history.map((h, i) => (
              <li key={i} className="border-b border-white/10 pb-2">
                <p>
                  <span className="text-green-400 font-semibold">Tx:</span>{" "}
                  {h.hash.slice(0, 25)}...
                </p>
                <p>
                  <span className="text-green-400 font-semibold">URI:</span>{" "}
                  {h.uri}
                </p>
                <p className="text-gray-400">{h.time}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
