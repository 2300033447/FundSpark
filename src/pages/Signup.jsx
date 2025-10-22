import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/form.css';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    setError(null);

    const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8081';

    fetch(`${API_BASE}/api/auth/signup`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((r) => r.json().then((b) => ({ ok: r.ok, body: b })))
      .then(({ ok, body }) => {
        if (!ok) {
          setError(body);
          return;
        }
        localStorage.setItem('fs_token', body.token);
        localStorage.setItem('fs_name', body.name || '');
        navigate('/');
      })
      .catch((err) => {
        console.warn('Signup failed, falling back to demo auth:', err?.message);
        const demoToken = 'demo-' + Date.now();
        localStorage.setItem('fs_token', demoToken);
        localStorage.setItem('fs_name', form.name || form.email || 'Demo User');
        setError('Backend unavailable — signed in locally (demo mode)');
        setTimeout(() => navigate('/'), 600);
      });
  }

  return (
    <div className="auth-page container">
      <div className="auth-main">
        <h2>Create account</h2>
        {error && <p className="muted">{String(error)}</p>}
        <form className="form" onSubmit={submit}>
          <label>Name
            <input name="name" value={form.name} onChange={update} required />
          </label>
          <label>Email
            <input name="email" type="email" value={form.email} onChange={update} required />
          </label>
          <label>Password
            <input name="password" type="password" value={form.password} onChange={update} required />
          </label>
          <div className="form-actions">
            <button className="btn" type="submit">Create account</button>
            <Link to="/login" className="btn-small" style={{ marginLeft: 10 }}>Sign in</Link>
          </div>
        </form>
      </div>

      <aside className="auth-side">
        <h3>Create your presence</h3>
        <ul>
          <li>Launch campaigns with impact</li>
          <li>Manage contributions and donors</li>
          <li>Publish progress updates and photos</li>
        </ul>

        <h4>Privacy & security</h4>
        <p className="muted">We never share your personal data. Sign up to manage and secure your campaigns.</p>

        <p style={{ marginTop: 12 }}><Link to="/login">Already have an account? Sign in</Link></p>
      </aside>
    </div>
  );
}
