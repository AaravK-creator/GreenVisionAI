import React from "react";

const Dashboard = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>🌿 Digital Twin Park Dashboard</h1>
      <p>Welcome! Choose an option to interact with your virtual eco-park.</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>View Real-time Park Data (Air, Biodiversity, etc.)</li>
        <li>Donate to plant a tree 🌳</li>
        <li>View your NFT collection</li>
      </ul>
    </div>
  );
};

export default Dashboard;