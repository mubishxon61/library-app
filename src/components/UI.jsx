import React from 'react';

// Badge
export function Badge({ type = 'gray', children }) {
  const styles = {
    green: { background: 'var(--green-light)', color: 'var(--green)' },
    red: { background: 'var(--red-light)', color: 'var(--red)' },
    amber: { background: 'var(--amber-light)', color: '#7a4a10' },
    blue: { background: 'var(--blue-light)', color: 'var(--blue)' },
    gray: { background: 'var(--cream3)', color: 'var(--ink3)' },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontSize: 11, fontWeight: 600, padding: '3px 9px',
      borderRadius: 20, textTransform: 'uppercase', letterSpacing: '.03em',
      ...styles[type],
    }}>
      {children}
    </span>
  );
}

// Button
export function Btn({ children, onClick, variant = 'dark', size = 'md', style: sx = {}, disabled = false }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    borderRadius: 8, fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
    cursor: disabled ? 'not-allowed' : 'pointer', border: 'none',
    transition: 'all .18s', opacity: disabled ? 0.6 : 1,
  };
  const sizes = {
    sm: { padding: '5px 11px', fontSize: 11 },
    md: { padding: '7px 14px', fontSize: 12 },
    lg: { padding: '12px 28px', fontSize: 15 },
  };
  const variants = {
    dark: { background: 'var(--ink)', color: '#fff' },
    outline: { background: 'transparent', border: '1.5px solid var(--cream3)', color: 'var(--ink2)' },
    danger: { background: 'var(--red-light)', color: 'var(--red)', border: '1px solid rgba(192,57,43,0.2)' },
    success: { background: 'var(--green-light)', color: 'var(--green)', border: '1px solid rgba(39,101,74,0.2)' },
    amber: { background: 'var(--amber-light)', color: 'var(--amber)', border: '1px solid rgba(201,129,58,0.2)' },
    primary: { width: '100%', padding: 13, background: 'var(--ink)', color: 'var(--cream)', border: 'none', borderRadius: 'var(--radius)', fontSize: 15 },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...sx }}
    >
      {children}
    </button>
  );
}

// Modal
export function Modal({ id, open, onClose, children, maxWidth = 520 }) {
  if (!open) return null;
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(26,20,16,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 500, backdropFilter: 'blur(2px)', animation: 'fadeIn .2s ease',
      }}
    >
      <div style={{
        background: 'var(--cream)', borderRadius: 'var(--radius-lg)',
        padding: 32, width: '90%', maxWidth,
        boxShadow: 'var(--shadow-lg)', maxHeight: '90vh', overflowY: 'auto',
      }}>
        {children}
      </div>
    </div>
  );
}

// Section Card
export function SectionCard({ title, children, style: sx = {} }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-lg)', padding: 24,
      border: '1px solid var(--cream3)', boxShadow: 'var(--shadow)',
      marginBottom: 20, ...sx,
    }}>
      {title && (
        <div style={{
          fontSize: 16, fontFamily: "'Playfair Display', serif", marginBottom: 16,
          color: 'var(--ink)', borderBottom: '1px solid var(--cream3)', paddingBottom: 12,
        }}>
          {title}
        </div>
      )}
      {children}
    </div>
  );
}

// FormGroup
export function FormGroup({ label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      {label && (
        <label style={{
          display: 'block', fontSize: 12, fontWeight: 600,
          color: 'var(--ink3)', textTransform: 'uppercase',
          letterSpacing: '.06em', marginBottom: 7,
        }}>
          {label}
        </label>
      )}
      {children}
    </div>
  );
}

// Table Wrap
export function TableWrap({ children }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--cream3)', overflow: 'hidden',
      boxShadow: 'var(--shadow)',
    }}>
      {children}
    </div>
  );
}

// Tab Nav
export function TabNav({ tabs, active, onChange }) {
  return (
    <div style={{
      display: 'flex', gap: 4, background: 'var(--cream2)',
      borderRadius: 'var(--radius)', padding: 4,
      width: 'fit-content', marginBottom: 20,
    }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            padding: '7px 16px', borderRadius: 8, border: 'none',
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500,
            cursor: 'pointer', transition: 'all .18s',
            background: active === tab.id ? '#fff' : 'transparent',
            color: active === tab.id ? 'var(--ink)' : 'var(--ink3)',
            boxShadow: active === tab.id ? 'var(--shadow)' : 'none',
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// Empty State
export function EmptyState({ icon = '📭', text = 'Ma\'lumot topilmadi' }) {
  return (
    <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--ink3)' }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontSize: 15 }}>{text}</div>
    </div>
  );
}

// Page Header
export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{
      marginBottom: 28, display: 'flex',
      alignItems: 'flex-start', justifyContent: 'space-between',
    }}>
      <div>
        <h1 style={{ fontSize: 26, color: 'var(--ink)', marginBottom: 4, fontFamily: "'Playfair Display', serif" }}>
          {title}
        </h1>
        {subtitle && <p style={{ fontSize: 14, color: 'var(--ink3)' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
