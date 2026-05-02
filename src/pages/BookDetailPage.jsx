import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormGroup, SectionCard } from '../components/UI';
import { GENRE_COLORS } from '../data/data';

export default function BookDetailPage() {
  const { books, currentUser, setCurrentPage, selectedBookId, rentBook, showToast } = useApp();
  const [rentModal, setRentModal] = useState(false);
  const [rentDays, setRentDays] = useState(14);

  const book = books.find(b => b.id === selectedBookId);
  if (!book) return null;

  const bg = GENRE_COLORS[book.genre] || '#f0ebe1';

  const returnDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + rentDays);
    return d.toLocaleDateString('uz-UZ');
  };

  const confirmRent = () => {
    setRentModal(false);
    rentBook();
  };

  return (
    <div className="fade-in">
      <button
        onClick={() => setCurrentPage('catalog')}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '7px 14px', marginBottom: 20,
          background: 'transparent', border: '1.5px solid var(--cream3)',
          borderRadius: 8, color: 'var(--ink2)', cursor: 'pointer',
          fontFamily: "'DM Sans',sans-serif", fontSize: 12,
        }}
      >
        ← Orqaga
      </button>

      {/* Hero */}
      <div style={{
        background: 'var(--ink)', borderRadius: 'var(--radius-lg)',
        padding: 36, display: 'flex', gap: 32,
        marginBottom: 24, color: 'var(--cream)',
      }}>
        <div style={{
          width: 120, height: 160, borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 52, flexShrink: 0, background: bg,
        }}>
          {book.cover}
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, marginBottom: 6, lineHeight: 1.2, fontFamily: "'Playfair Display',serif" }}>
            {book.title}
          </div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', marginBottom: 12 }}>
            {book.author} · {book.year}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[book.genre, `Jami: ${book.copies} nusxa`].map(m => (
              <span key={m} style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: 20 }}>
                {m}
              </span>
            ))}
            <span style={{
              fontSize: 12, padding: '4px 12px', borderRadius: 20,
              background: 'rgba(255,255,255,0.1)',
              color: book.available > 0 ? 'var(--amber2)' : '#f87171',
            }}>
              Mavjud: {book.available} nusxa
            </span>
          </div>
        </div>
      </div>

      {/* Annotation */}
      <SectionCard title="Annotatsiya">
        <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--ink2)' }}>{book.annotation}</p>
      </SectionCard>

      {/* Action */}
      {currentUser?.role === 'user' && (
        book.available > 0 ? (
          <button
            onClick={() => setRentModal(true)}
            style={{
              padding: '12px 28px', background: 'var(--ink)', color: 'var(--cream)',
              border: 'none', borderRadius: 'var(--radius)', cursor: 'pointer',
              fontFamily: "'DM Sans',sans-serif", fontSize: 15, fontWeight: 500,
            }}
          >
            📖 Ijaraga olish
          </button>
        ) : (
          <div style={{
            background: 'var(--red-light)', border: '1px solid rgba(192,57,43,0.2)',
            borderRadius: 'var(--radius)', padding: '10px 14px',
            fontSize: 13, color: 'var(--red)', display: 'flex', alignItems: 'center', gap: 8,
          }}>
            ⚠️ Hozirda barcha nusxalar band. Keyinroq urinib ko'ring.
          </div>
        )
      )}

      {currentUser?.role === 'admin' && (
        <button style={{
          padding: '8px 18px', background: 'var(--ink)', color: '#fff',
          border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif",
          fontSize: 13, cursor: 'pointer',
        }}>
          ✏️ Tahrirlash
        </button>
      )}

      {/* Rent Modal */}
      <Modal open={rentModal} onClose={() => setRentModal(false)}>
        <h3 style={{ fontSize: 20, marginBottom: 6, fontFamily: "'Playfair Display',serif" }}>Kitob ijarasi</h3>
        <p style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 24 }}>{book.title}</p>
        <FormGroup label="Ijara muddati">
          <select value={rentDays} onChange={e => setRentDays(+e.target.value)}>
            {[7, 14, 21, 30].map(d => <option key={d} value={d}>{d} kun</option>)}
          </select>
        </FormGroup>
        <p style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>
          Qaytarish sanasi: <strong>{returnDate()}</strong>
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
          <button onClick={() => setRentModal(false)} style={outlineBtn}>Bekor qilish</button>
          <button onClick={confirmRent} style={darkBtn}>✓ Ijaraga olish</button>
        </div>
      </Modal>
    </div>
  );
}

const darkBtn = { padding: '8px 18px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' };
const outlineBtn = { padding: '8px 18px', background: 'transparent', color: 'var(--ink2)', border: '1.5px solid var(--cream3)', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, cursor: 'pointer' };
