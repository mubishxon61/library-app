import React from 'react';
import { useApp } from '../context/AppContext';

const NavItem = ({ icon, label, page }) => {
  const { currentPage, setCurrentPage } = useApp();
  const isActive = currentPage === page;
  return (
    <div
      onClick={() => setCurrentPage(page)}
      style={{
        display: 'flex', alignItems: 'center', gap: 11,
        padding: '10px 24px', margin: '1px 0',
        color: isActive ? 'var(--amber2)' : 'rgba(250,247,242,0.6)',
        fontSize: 14, cursor: 'pointer',
        borderLeft: `3px solid ${isActive ? 'var(--amber2)' : 'transparent'}`,
        background: isActive ? 'rgba(201,129,58,0.08)' : 'transparent',
        transition: 'all .18s',
      }}
      onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = 'var(--cream)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; } }}
      onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = 'rgba(250,247,242,0.6)'; e.currentTarget.style.background = 'transparent'; } }}
    >
      <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{icon}</span>
      {label}
    </div>
  );
};

export default function Sidebar() {
  const { currentUser, logout } = useApp();
  if (!currentUser) return null;

  const initials = currentUser.initials || 'U';

  return (
    <aside style={{
      width: 240, minHeight: '100vh',
      background: 'var(--ink)',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', left: 0, top: 0, bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{
        padding: '28px 24px 24px',
        fontFamily: "'Playfair Display', serif",
        fontSize: 19, color: 'var(--cream)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        flexShrink: 0,
      }}>
        📚 Kitob<span style={{ color: 'var(--amber2)' }}>xona</span>
      </div>

      {/* Nav */}
      {currentUser.role === 'user' ? (
        <>
          <SectionLabel>Foydalanuvchi</SectionLabel>
          <NavItem icon="🏛️" label="Katalog" page="catalog" />
          <NavItem icon="👤" label="Shaxsiy kabinet" page="profile" />
        </>
      ) : (
        <>
          <SectionLabel>Admin Panel</SectionLabel>
          <NavItem icon="📊" label="Dashboard" page="dashboard" />
          <NavItem icon="🏛️" label="Katalog" page="catalog" />
          <NavItem icon="📋" label="Kitoblar" page="books-manage" />
          <NavItem icon="👥" label="Foydalanuvchilar" page="users-manage" />
          <NavItem icon="🔄" label="Ijara bo'limi" page="circulation" />
          <NavItem icon="👤" label="Profil" page="profile" />
        </>
      )}

      {/* Bottom */}
      <div style={{
        marginTop: 'auto',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '16px 24px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'var(--amber)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 600, flexShrink: 0,
          }}>
            {initials}
          </div>
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <div style={{ fontSize: 13, color: 'var(--cream)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentUser.name}
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
              {currentUser.role === 'admin' ? 'Kutubxonachi' : 'Kitobxon'}
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              background: 'none', border: 'none',
              color: 'rgba(255,255,255,0.35)', cursor: 'pointer',
              fontSize: 18, padding: 4,
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--red)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
            title="Chiqish"
          >
            ⏏
          </button>
        </div>
      </div>
    </aside>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '.1em', color: 'rgba(255,255,255,0.3)',
      padding: '20px 24px 8px',
    }}>
      {children}
    </div>
  );
}
