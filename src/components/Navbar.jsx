import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav>
      <Link to="/" className="brand">
        <Activity color="var(--neon-cyan)" />
        <span className="brand-font glitch" data-text="SERVESPHERE">SERVESPHERE</span>
      </Link>
      <div className="links">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/register" className={isActive('/register')}>Volunteer</Link>
        <Link to="/dashboard" className={isActive('/dashboard')}>NGO Board</Link>
        <Link to="/matches" className={isActive('/matches')}>Matches</Link>
      </div>
    </nav>
  );
};

export default Navbar;
