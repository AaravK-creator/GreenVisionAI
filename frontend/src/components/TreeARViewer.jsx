import React, { useEffect, useState } from "react";

function TreeARViewer() {
  const [treeData, setTreeData] = useState(null);

  useEffect(() => {
    // Simulated fetch from backend/IPFS
    async function fetchTreeData() {
      const res = await fetch("http://localhost:5000/api/trees/123"); 
      const data = await res.json();
      setTreeData(data);
    }
    fetchTreeData();

    // Load AR.js
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/ar.js@3.3.2/aframe/build/aframe-ar.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (!treeData) return <p>Loading AR Tree...</p>;

  // Dynamic attributes based on metadata
  const scaleFactor = Math.min(1, treeData.co2_offset_kg / 20); // bigger if more CO2 captured
  const color =
    treeData.health === "healthy"
      ? "green"
      : treeData.health === "critical"
      ? "red"
      : "yellow";

  return (
    <div>
      <h2>🌳 AR Digital Twin Viewer</h2>
      <p>Point your camera at the Hiro marker to see your NFT Tree!</p>

      <a-scene embedded arjs="trackingMethod: best; sourceType: webcam;">
        <a-marker preset="hiro">
          {/* 3D Tree (basic cone + cylinder model instead of heavy GLTF) */}
          <a-entity>
            {/* Trunk */}
            <a-cylinder
              position="0 0.5 0"
              radius="0.1"
              height="1"
              color="#8B4513"
            ></a-cylinder>

            {/* Leaves */}
            <a-sphere
              position="0 1.5 0"
              radius={scaleFactor + 0.5}
              color={color}
            ></a-sphere>
          </a-entity>
        </a-marker>
        <a-entity camera></a-entity>
      </a-scene>

      <div style={{ marginTop: "20px" }}>
        <h3>{treeData.name} 🌿</h3>
        <p><b>Species:</b> {treeData.species}</p>
        <p><b>CO₂ Offset:</b> {treeData.co2_offset_kg} kg</p>
        <p><b>Health:</b> {treeData.health}</p>
      </div>
    </div>
  );
}

export default TreeARViewer;
