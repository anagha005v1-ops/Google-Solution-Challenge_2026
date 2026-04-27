import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    skills: '',
    location: '',
    availability: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('TRANSMITTING...');
    try {
      await addDoc(collection(db, 'volunteers'), {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        createdAt: new Date()
      });
      setStatus('OPERATIVE REGISTERED');
      setFormData({ name: '', skills: '', location: '', availability: '' });
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      console.error(error);
      setStatus('ERROR: TRANSMISSION FAILED');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <div className="cybr-card">
        <h2 style={{ color: 'var(--neon-cyan)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <UserPlus /> ENROLL VOLUNTEER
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
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>OPERATIVE ALIAS (NAME)</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Neo"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>SKILLSET (COMMA SEPARATED)</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.skills}
              onChange={e => setFormData({...formData, skills: e.target.value})}
              placeholder="e.g. Medical, Logistics, Coding"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>SECTOR (LOCATION)</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.location}
              onChange={e => setFormData({...formData, location: e.target.value})}
              placeholder="e.g. Sector 7G"
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', color: '#aaa' }}>AVAILABILITY</label>
            <input 
              type="text" 
              className="cybr-input" 
              required
              value={formData.availability}
              onChange={e => setFormData({...formData, availability: e.target.value})}
              placeholder="e.g. Weekends, Night Shift"
            />
          </div>
          
          <button type="submit" className="cybr-btn mt-2">INITIALIZE UPLOAD</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
