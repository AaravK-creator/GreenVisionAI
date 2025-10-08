import React, { useState } from 'react';
import 'C:/Users/prans/GreenVisionAI/frontend/src/styles/app.css';
import Dashboard from './components/Dashboard';
import TreeARViewer from './components/TreeARViewer';
import TreeMintForm from './components/TreeMintForm';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="card">
            <h1>Welcome to GreenVisionAI 🌿</h1>
            <p>Your AI-powered solution for a greener planet.</p>
          </div>
        );
      case 'dashboard':
        return <Dashboard />;
      case 'ar-viewer':
        return <TreeARViewer />;
      case 'mint-tree':
        return <TreeMintForm />;
      case 'contact':
        return (
          <div className="card">
            <h2>Contact Us</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent! We will contact you soon.');
                e.target.reset();
              }}
            >
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" required></textarea>
              <button type="submit">Send</button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>GreenVisionAI 🌿</h1>
        <nav>
          <button onClick={() => setActiveSection('home')}>Home</button>
          <button onClick={() => setActiveSection('dashboard')}>Dashboard</button>
          <button onClick={() => setActiveSection('ar-viewer')}>AR Viewer</button>
          <button onClick={() => setActiveSection('mint-tree')}>Mint Tree NFT</button>
          <button onClick={() => setActiveSection('contact')}>Contact</button>
        </nav>
      </header>
      <main>{renderSection()}</main>
      <footer>
        <p>&copy; 2025 GreenVisionAI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
