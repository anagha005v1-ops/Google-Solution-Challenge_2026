import { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { ShieldAlert, Activity } from 'lucide-react';

const Dashboard = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    requiredSkills: '',
    urgency: 'Medium',
    location: ''
  });
  const [needs, setNeeds] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'needs'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const needsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNeeds(needsData);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('BROADCASTING...');
    try {
      await addDoc(collection(db, 'needs'), {
        ...formData,
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()),
        createdAt: new Date(),
        status: 'OPEN'
      });
      setStatus('BROADCAST SUCCESSFUL');
      setFormData({ title: '', description: '', requiredSkills: '', urgency: 'Medium', location: '' });
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error(error);
      setStatus('ERROR: BROADCAST FAILED');
    }
  };

  return (
    <div className="grid-2" style={{ marginTop: '30px' }}>
      <div className="cybr-card">
        <h2 style={{ color: 'var(--neon-magenta)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldAlert /> BROADCAST SOS
        </h2>
        
        {status && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '20px', 
            border: `1px solid ${status.includes('ERROR') ? 'var(--neon-magenta)' : 'var(--neon-cyan)'}`,
            color: status.includes('ERROR') ? 'var(--neon-magenta)' : 'var(--neon-cyan)',
            backgroundColor: 'rgba(0,0,0,0.5)'
          }}>
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>MISSION TITLE</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
              placeholder="e.g. Medkit Distribution"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>MISSION INTEL (DESCRIPTION)</label>
            <textarea 
              className="cybr-input" 
              rows="3"
              required
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>REQUIRED SKILLS</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.requiredSkills}
              onChange={e => setFormData({...formData, requiredSkills: e.target.value})}
              placeholder="e.g. Medical, Driving"
            />
          </div>
          <div className="grid-2">
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>SECTOR</label>
              <input 
                type="text" 
                className="cybr-input" 
                required
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>DEFCON (URGENCY)</label>
              <select 
                className="cybr-input" 
                value={formData.urgency}
                onChange={e => setFormData({...formData, urgency: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="cybr-btn secondary mt-2">TRANSMIT TO NETWORK</button>
        </form>
      </div>

      <div>
        <h2 style={{ color: 'var(--neon-yellow)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Activity /> ACTIVE MISSIONS
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '70vh', overflowY: 'auto', paddingRight: '10px' }}>
          {needs.map(need => (
            <div key={need.id} className="cybr-card" style={{ padding: '15px', borderLeft: `3px solid ${need.urgency === 'Critical' ? 'var(--neon-magenta)' : 'var(--neon-yellow)'}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 style={{ color: '#fff', margin: '0 0 10px 0' }}>{need.title}</h4>
                <span className="tag" style={{ 
                  color: need.urgency === 'Critical' ? 'var(--neon-magenta)' : 'var(--neon-cyan)',
                  borderColor: need.urgency === 'Critical' ? 'var(--neon-magenta)' : 'var(--neon-cyan)'
                }}>{need.urgency}</span>
              </div>
              <p style={{ color: '#aaa', fontSize: '0.9rem', marginBottom: '10px' }}>{need.description}</p>
              <div>
                {need.requiredSkills?.map((skill, i) => (
                  <span key={i} className="tag">{skill}</span>
                ))}
              </div>
              <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#666', display: 'flex', justifyContent: 'space-between' }}>
                <span>SECTOR: {need.location}</span>
                <span>STATUS: {need.status}</span>
              </div>
            </div>
          ))}
          {needs.length === 0 && (
            <p style={{ color: '#666', textAlign: 'center', padding: '40px 0' }}>NO ACTIVE MISSIONS DETECTED.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
