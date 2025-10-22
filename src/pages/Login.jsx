import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/form.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false); // 👈 New state
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Login component mounted');
  }, []);

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function togglePassword() {
    setShowPassword((prev) => !prev);
  }

  function submit(e) {
    e.preventDefault();
    setError(null);

    const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:8081';

    fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
      .then((r) => r.json().then((b) => ({ ok: r.ok, body: b })))
      .then(({ ok, body }) => {
        if (!ok || !body.token) {
          setError(body.message || 'Invalid credentials');
          return;
        }

        localStorage.setItem('fs_token', body.token);
        localStorage.setItem('fs_name', body.name || '');
        navigate('/');
      })
      .catch((err) => {
        console.error('Login error:', err);
        setError('Login failed: ' + (err?.message || 'Unknown error'));
      });
  }

  return (
    <div className="auth-hero container">
      <div style={{ padding: 6, textAlign: 'center', background: 'transparent', color: 'var(--muted)' }}>
        Debug: Login component mounted
      </div>

      <div className="hero-left">
        <h1>Sign in to your account</h1>
        <p className="muted">Access your campaigns and support new ideas.</p>
      </div>

      <div className="hero-right">
        <div className="login-card">
          <form className="form" onSubmit={submit}>
            <label>
              Email address
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={update}
                required
              />
            </label>

            <label>
              Password
              <div style={{ position: 'relative' }}>
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={update}
                  required
                  style={{ paddingRight: '40px' }}
                />
                <button
                  type="button"
                  onClick={togglePassword}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: 'var(--muted)'
                  }}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </label>

            <div className="remember-center">
              <label>
                <input type="checkbox" name="remember" /> Remember me
              </label>
            </div>

            {error && (
              <div className="muted" style={{ marginBottom: 8, color: 'red' }}>
                {String(error)}
              </div>
            )}

            <button className="btn-gradient" type="submit">
              Sign In
            </button>

            <div className="login-links">
              <a href="#">Forgot password?</a>
              <span>
                Don’t have an account? <Link to="/signup">Sign up now</Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
