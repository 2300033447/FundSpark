import React, {useEffect, useState} from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar(){
  const [user, setUser] = useState(null);
  const [dark, setDark] = useState(() => localStorage.getItem('fs_theme') === 'dark');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem('fs_token');
    if(!token) return;
    fetch('/api/auth/me', {headers: { Authorization: 'Bearer ' + token }})
      .then(r => r.json().then(b=>({ok:r.ok, body:b})))
      .then(({ok, body})=>{ if(ok) setUser(body); else { localStorage.removeItem('fs_token'); localStorage.removeItem('fs_name'); } })
      .catch(()=>{ localStorage.removeItem('fs_token'); localStorage.removeItem('fs_name'); });
  },[]);

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('fs_theme', dark ? 'dark' : 'light');
  },[dark]);

  function signOut(){
    localStorage.removeItem('fs_token');
    localStorage.removeItem('fs_name');
    setUser(null);
    navigate('/');
  }

  function toggleTheme(){ setDark(d => !d); }
  function toggleMenu(){ setOpen(o => !o); }

  const location = useLocation();
  // active route detection for styling
  const activeIndex = location.pathname.startsWith('/signup') ? 1 : 0;

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight:8}} aria-hidden>
            <circle cx="12" cy="12" r="10" fill="#2563eb" />
            <path d="M8 12l2.5 2L16 9" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          FundSpark
        </Link>
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/campaigns">Campaigns</NavLink>
            <NavLink to="/create">Create Campaign</NavLink>
          </div>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              <span className={`icon sun ${dark? 'hidden':''}`}>☀</span>
              <span className={`icon moon ${dark? '':'hidden'}`}>🌙</span>
            </button>
            <button className="hamburger" onClick={toggleMenu} aria-label="Menu">☰</button>
            {!user && (
              <div className="auth-toggle" data-index={activeIndex}>
                <NavLink to="/login" className="auth-item">Sign in</NavLink>
                <NavLink to="/signup" className="auth-item auth-cta">Sign up</NavLink>
              </div>
            )}
            {user && (
              <>
                <span style={{fontWeight:600,color:'var(--nav)'}}>Hi, {user.name || localStorage.getItem('fs_name') || 'User'}</span>
                <button className="btn-small" onClick={signOut}>Sign out</button>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Mobile slide-out menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`} role="dialog" aria-hidden={!open}>
        <div className="mobile-backdrop" onClick={()=>setOpen(false)} aria-hidden />
        <div className="mobile-menu-inner">
          <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
          <NavLink to="/campaigns" onClick={()=>setOpen(false)}>Campaigns</NavLink>
          <NavLink to="/create" onClick={()=>setOpen(false)}>Create Campaign</NavLink>
          <div style={{marginTop:16}}>
            {!user ? (
              <>
                <NavLink to="/login" onClick={()=>setOpen(false)}>Sign in</NavLink>
                <NavLink to="/signup" onClick={()=>setOpen(false)} className="auth-cta">Sign up</NavLink>
              </>
            ) : (
              <button className="btn-small" onClick={() => { signOut(); setOpen(false); }}>Sign out</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
