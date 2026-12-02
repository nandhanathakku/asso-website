
import React from 'react';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError('');

    try {
      const r = await api.post('/auth/token/', { username, password });

      localStorage.setItem('asso_access', r.data.access);
      localStorage.setItem('asso_refresh', r.data.refresh);

      nav('/admin');
    } catch {
      setError('Login failed. Check your username and password.');
    }
  }

  return (
    <section className="login-wrap">
      <form className="login-card" onSubmit={submit}>

        <div className="brand-mark login-mark">ASSO</div>
        <div className="section-kicker">ADMINISTRATION</div>

        <h1>Welcome back</h1>
        <p>Sign in to manage ASSO website content.</p>

        <label>
          Username
          <input
            autoComplete="username"
            required
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </label>

        <label>
          Password

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{ width: '100%', paddingRight: '45px' }}
            />

            <span
  onClick={() => setShowPassword(!showPassword)}
  style={{
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    cursor: 'pointer',
    fontSize: '20px'
  }}
>
  {showPassword ? '👁️' : '👁️‍🗨️'}
</span>
          </div>
        </label>

        <button className="button button-dark" type="submit">
          Sign in
        </button>

        {error && <p className="error-text">{error}</p>}

        <Link className="back-link" to="/">
          ← Back to website
        </Link>

      </form>
    </section>
  );
}
