import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { GoogleGenAI } from '@google/genai';
import { Cpu, Zap } from 'lucide-react';

const Matches = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [needs, setNeeds] = useState([]);
  const [matches, setMatches] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const vSnapshot = await getDocs(collection(db, 'volunteers'));
        const nSnapshot = await getDocs(collection(db, 'needs'));
        
        setVolunteers(vSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setNeeds(nSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  const generateMatches = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI API KEY MISSING. PLEASE CONFIGURE ENV.");
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `
        You are an advanced AI matching system for a cyberpunk volunteer network.
        
        Available Volunteers:
        ${JSON.stringify(volunteers.map(v => ({ id: v.id, name: v.name, skills: v.skills, location: v.location })), null, 2)}
        
        Active Missions (Needs):
        ${JSON.stringify(needs.map(n => ({ id: n.id, title: n.title, requiredSkills: n.requiredSkills, location: n.location, urgency: n.urgency })), null, 2)}
        
        Analyze the data and create optimal matches based on skills and location. 
        Return ONLY a JSON array of objects with this exact structure:
        [
          {
            "missionTitle": "string",
            "volunteerName": "string",
            "matchReason": "short explanation of why they match (cyberpunk tone)",
            "compatibilityScore": number (1-100)
          }
        ]
        Do not include markdown blocks or any other text.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let responseText = response.text;
      // Clean up markdown if any
      if (responseText.includes('\`\`\`')) {
        responseText = responseText.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
      }
      
      const parsedMatches = JSON.parse(responseText);
      setMatches(parsedMatches);

    } catch (err) {
      console.error(err);
      setError(err.message || "NEURAL NETWORK FAILURE. CANNOT COMPUTE MATCHES.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '30px' }}>
      <div className="text-center mb-2">
        <h2 style={{ color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <Cpu size={32} /> NEURAL MATCHING MATRIX
        </h2>
        <p style={{ color: '#aaa', margin: '10px 0 30px 0' }}>
          Initiate AI algorithms to align operative skillsets with critical mission parameters.
        </p>
        
        <button 
          className="cybr-btn accent" 
          onClick={generateMatches}
          disabled={loading || volunteers.length === 0 || needs.length === 0}
          style={{ fontSize: '1.2rem', padding: '15px 30px' }}
        >
          {loading ? 'COMPUTING MATRICES...' : 'INITIATE NEURAL MATCH'}
        </button>

        {error && (
          <div style={{ color: 'var(--neon-magenta)', marginTop: '20px', border: '1px solid var(--neon-magenta)', padding: '10px', background: 'rgba(255,0,60,0.1)' }}>
            {error}
          </div>
        )}
      </div>

      {matches && (
        <div className="grid-2 mt-2" style={{ marginTop: '40px' }}>
          {matches.map((match, idx) => (
            <div key={idx} className="cybr-card" style={{ position: 'relative' }}>
              <Zap color="var(--neon-yellow)" style={{ position: 'absolute', top: '20px', right: '20px' }} />
              <h3 style={{ color: '#fff', marginBottom: '15px' }}>{match.missionTitle}</h3>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ color: '#aaa' }}>ASSIGNED OPERATIVE: </span>
                <strong style={{ color: 'var(--neon-cyan)', fontSize: '1.2rem' }}>{match.volunteerName}</strong>
              </div>
              <div style={{ marginBottom: '10px' }}>
                <span style={{ color: '#aaa' }}>COMPATIBILITY: </span>
                <span style={{ 
                  color: match.compatibilityScore > 80 ? 'var(--neon-cyan)' : 'var(--neon-yellow)',
                  fontWeight: 'bold'
                }}>
                  {match.compatibilityScore}%
                </span>
              </div>
              <p style={{ color: '#aaa', fontSize: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px', marginTop: '10px' }}>
                <span style={{ color: 'var(--neon-magenta)' }}>SYSTEM LOG: </span>
                {match.matchReason}
              </p>
            </div>
          ))}
        </div>
      )}

      {matches && matches.length === 0 && (
        <p className="text-center" style={{ color: '#aaa', marginTop: '40px' }}>NO VIABLE MATCHES FOUND IN CURRENT DATABANKS.</p>
      )}
    </div>
  );
};

export default Matches;
