import { Link } from 'react-router-dom';
import { Network, ShieldAlert, Cpu } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ marginTop: '50px' }}>
      <div className="text-center mb-2">
        <h1 className="glitch" data-text="INITIATE PROTOCOL: ASSIST" style={{ fontSize: '3rem', marginBottom: '20px' }}>
          INITIATE PROTOCOL: ASSIST
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#a0a0a0', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          ServeSphere is a next-gen resource allocation matrix. We connect rogue volunteers with critical NGO missions using AI-driven matching algorithms.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/register">
            <button className="cybr-btn">BECOME A VOLUNTEER</button>
          </Link>
          <Link to="/dashboard">
            <button className="cybr-btn secondary">ACCESS NGO PORTAL</button>
          </Link>
        </div>
      </div>

      <div className="grid-3 mt-2" style={{ marginTop: '80px' }}>
        <div className="cybr-card text-center">
          <Network size={48} color="var(--neon-cyan)" style={{ marginBottom: '15px' }} />
          <h3 style={{ color: 'var(--neon-cyan)', marginBottom: '10px' }}>NEURAL MATCHING</h3>
          <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
            Powered by Google's Gemini AI, we analyze volunteer skills and NGO requirements to calculate the optimal probability of mission success.
          </p>
        </div>
        <div className="cybr-card text-center">
          <ShieldAlert size={48} color="var(--neon-magenta)" style={{ marginBottom: '15px' }} />
          <h3 style={{ color: 'var(--neon-magenta)', marginBottom: '10px' }}>CRITICAL NEEDS</h3>
          <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
            Centralized matrix for NGOs to broadcast SOS signals and critical resource shortages in real-time.
          </p>
        </div>
        <div className="cybr-card text-center">
          <Cpu size={48} color="var(--neon-yellow)" style={{ marginBottom: '15px' }} />
          <h3 style={{ color: 'var(--neon-yellow)', marginBottom: '10px' }}>SYSTEM SYNC</h3>
          <p style={{ color: '#aaa', fontSize: '0.9rem' }}>
            Live decentralized ledger (Firebase) ensuring all nodes and operatives are continuously updated on mission status.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
