import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FormGroup, Btn } from '../components/UI';

export default function AuthPage() {
  const { login, register } = useApp();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (password.length < 8) { setError("Parol kamida 8 ta belgidan iborat bo'lishi kerak"); return; }
    setError('');
    login(email, password);
  };

  const handleRegister = () => {
    if (password.length < 8) { setError("Parol kamida 8 ta belgidan iborat bo'lishi kerak"); return; }
    setError('');
    register(password);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--cream)' }}>
      {/* Left panel */}
      <div style={{
        flex: 1, background: 'var(--ink)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: 64,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'repeating-linear-gradient(45deg, transparent, transparent 60px, rgba(201,129,58,0.04) 60px, rgba(201,129,58,0.04) 61px)',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: 'var(--cream)', marginBottom: 48 }}>
            📚 Kitob<span style={{ color: 'var(--amber2)' }}>xona</span>
          </div>
          <h1 style={{ fontSize: 42, fontWeight: 700, color: 'var(--cream)', lineHeight: 1.2, marginBottom: 16 }}>
            Bilim<br />olam kapisi
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(250,247,242,0.55)', lineHeight: 1.7, maxWidth: 340 }}>
            Minglab kitoblar, qulay katalog va onlayn ijara tizimi — hammasi bir joyda.
          </p>
          <div style={{ marginTop: 48, display: 'flex', gap: 32 }}>
            {[['247', 'Kitob'], ['583', 'Kitobxon'], ['91', 'Faol ijara']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--amber2)', fontFamily: "'Playfair Display', serif" }}>{val}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{
        width: 480, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '64px 56px',
        background: 'var(--cream)',
      }}>
        {mode === 'login' ? (
          <>
            <h2 style={{ fontSize: 28, marginBottom: 6, color: 'var(--ink)', fontFamily: "'Playfair Display', serif" }}>
              Xush kelibsiz
            </h2>
            <p style={{ fontSize: 14, color: 'var(--ink3)', marginBottom: 36 }}>
              Hisobingizga kiring
            </p>
            <FormGroup label="Email manzil">
              <input
                type="email"
                placeholder="email@kitob.uz"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
            </FormGroup>
            <FormGroup label="Parol">
              <input
                type="password"
                placeholder="Kamida 8 ta belgi"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
            </FormGroup>
            {error && <div style={{ fontSize: 12, color: 'var(--red)', marginBottom: 12 }}>{error}</div>}
            <button
              onClick={handleLogin}
              style={{
                width: '100%', padding: 13, background: 'var(--ink)',
                color: 'var(--cream)', border: 'none', borderRadius: 'var(--radius)',
                fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500,
                cursor: 'pointer', transition: 'background .2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--ink2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--ink)'}
            >
              Kirish →
            </button>
            <div style={{ fontSize: 13, color: 'var(--ink3)', textAlign: 'center', marginTop: 20 }}>
              Hisobingiz yo'qmi?{' '}
              <span
                onClick={() => { setMode('register'); setError(''); }}
                style={{ color: 'var(--amber)', fontWeight: 500, cursor: 'pointer' }}
              >
                Ro'yxatdan o'ting
              </span>
            </div>
            <div style={{ marginTop: 24, padding: '14px 16px', background: 'var(--cream2)', borderRadius: 'var(--radius)', fontSize: 12, color: 'var(--ink3)' }}>
              <strong>Test kirish:</strong><br />
              Admin: <code>admin@kitob.uz</code> / <code>12345678</code><br />
              Foydalanuvchi: <code>user@kitob.uz</code> / <code>12345678</code>
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontSize: 28, marginBottom: 6, color: 'var(--ink)', fontFamily: "'Playfair Display', serif" }}>
              Ro'yxatdan o'tish
            </h2>
            <p style={{ fontSize: 14, color: 'var(--ink3)', marginBottom: 36 }}>
              Yangi hisob yarating
            </p>
            <FormGroup label="To'liq ism">
              <input type="text" placeholder="Ism Familiya" value={name} onChange={e => setName(e.target.value)} />
            </FormGroup>
            <FormGroup label="Email manzil">
              <input type="email" placeholder="email@kitob.uz" value={email} onChange={e => setEmail(e.target.value)} />
            </FormGroup>
            <FormGroup label="Parol">
              <input
                type="password"
                placeholder="Kamida 8 ta belgi"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleRegister()}
              />
            </FormGroup>
            {error && <div style={{ fontSize: 12, color: 'var(--red)', marginBottom: 12 }}>{error}</div>}
            <button
              onClick={handleRegister}
              style={{
                width: '100%', padding: 13, background: 'var(--ink)',
                color: 'var(--cream)', border: 'none', borderRadius: 'var(--radius)',
                fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Ro'yxatdan o'tish →
            </button>
            <div style={{ fontSize: 13, color: 'var(--ink3)', textAlign: 'center', marginTop: 20 }}>
              Hisobingiz bormi?{' '}
              <span
                onClick={() => { setMode('login'); setError(''); }}
                style={{ color: 'var(--amber)', fontWeight: 500, cursor: 'pointer' }}
              >
                Tizimga kiring
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
