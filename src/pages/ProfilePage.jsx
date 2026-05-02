import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TabNav, SectionCard, FormGroup, Badge } from '../components/UI';

const TABS = [
  { id: 'active', label: '📖 Faol ijaralar' },
  { id: 'history', label: '📜 Tarix' },
  { id: 'settings', label: "⚙️ Ma'lumotlar" },
];

export default function ProfilePage() {
  const { currentUser, rentals, showToast } = useApp();
  const [tab, setTab] = useState('active');
  const [fname, setFname] = useState('Ali');
  const [lname, setLname] = useState('Valiyev');
  const [email, setEmail] = useState('user@kitob.uz');
  const [phone, setPhone] = useState('+998 90 123 45 67');

  if (!currentUser) return null;

  const myRentals = rentals.filter(r => !r.returned && (currentUser.role === 'admin' || r.userId === 'U001'));
  const returned = rentals.filter(r => r.returned && (currentUser.role === 'admin' || r.userId === 'U001'));

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{
        background: 'var(--ink)', borderRadius: 'var(--radius-lg)',
        padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 20,
        marginBottom: 24, color: 'var(--cream)',
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: 'var(--amber)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 700, flexShrink: 0,
        }}>
          {currentUser.initials}
        </div>
        <div>
          <div style={{ fontSize: 22, fontFamily: "'Playfair Display',serif" }}>{currentUser.name}</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{currentUser.email}</div>
          <div style={{ marginTop: 8 }}>
            <Badge type="amber">{currentUser.role === 'admin' ? 'Kutubxonachi' : 'Kitobxon'}</Badge>
          </div>
        </div>
      </div>

      <TabNav tabs={TABS} active={tab} onChange={setTab} />

      {/* Active rentals */}
      {tab === 'active' && (
        <div>
          {myRentals.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--ink3)' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
              <div style={{ fontSize: 15 }}>Hozirda faol ijara yo'q</div>
            </div>
          ) : (
            myRentals.map(r => {
              const due = new Date(r.due);
              const today = new Date();
              const diff = Math.round((due - today) / 86400000);
              const labelColor = r.overdue ? 'var(--red)' : diff <= 3 ? '#d97706' : 'var(--green)';
              const labelBg = r.overdue ? 'var(--red-light)' : diff <= 3 ? '#fef3c7' : 'var(--green-light)';
              const label = r.overdue ? `${Math.abs(diff)} kun o'tdi!` : `${diff} kun qoldi`;
              return (
                <div key={r.id} style={{
                  background: '#fff', borderRadius: 'var(--radius-lg)', padding: '16px 20px',
                  border: '1px solid var(--cream3)', boxShadow: 'var(--shadow)',
                  marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14,
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>📖</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', marginBottom: 2 }}>{r.bookTitle}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink3)' }}>Qaytarish: {r.due}</div>
                    {r.overdue && (
                      <div style={{ marginTop: 6, background: 'var(--red-light)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 8, padding: '6px 10px', fontSize: 12, color: 'var(--red)' }}>
                        ⚠️ Muddat o'tib ketdi!
                      </div>
                    )}
                  </div>
                  <span style={{ padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: labelBg, color: labelColor }}>
                    {label}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* History */}
      {tab === 'history' && (
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--cream3)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
          <table>
            <thead>
              <tr><th>Kitob</th><th>Olingan</th><th>Qaytarilgan</th><th>Holat</th></tr>
            </thead>
            <tbody>
              {returned.length === 0 ? (
                <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--ink3)', padding: 24 }}>Tarix mavjud emas</td></tr>
              ) : (
                returned.map(r => (
                  <tr key={r.id}>
                    <td><strong>{r.bookTitle}</strong></td>
                    <td>{r.issued}</td>
                    <td>{r.due}</td>
                    <td><Badge type="green">Qaytarildi</Badge></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Settings */}
      {tab === 'settings' && (
        <SectionCard title="Shaxsiy ma'lumotlar">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormGroup label="Ism"><input value={fname} onChange={e => setFname(e.target.value)} /></FormGroup>
            <FormGroup label="Familiya"><input value={lname} onChange={e => setLname(e.target.value)} /></FormGroup>
          </div>
          <FormGroup label="Email"><input type="email" value={email} onChange={e => setEmail(e.target.value)} /></FormGroup>
          <FormGroup label="Telefon"><input type="tel" value={phone} onChange={e => setPhone(e.target.value)} /></FormGroup>
          <button
            onClick={() => showToast("Ma'lumotlar saqlandi ✓")}
            style={{ padding: '8px 18px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
          >
            Saqlash
          </button>
        </SectionCard>
      )}
    </div>
  );
}
