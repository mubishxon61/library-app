import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Modal, FormGroup, PageHeader } from '../components/UI';
import { GENRES, COVER_COLORS, GENRE_COLORS } from '../data/data';

const BOOKS_PER_PAGE = 12;

export default function CatalogPage() {
  const { books, currentUser, setCurrentPage, setSelectedBookId, rentBook, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [avail, setAvail] = useState('');
  const [page, setPage] = useState(1);
  const [rentModal, setRentModal] = useState(null);
  const [rentDays, setRentDays] = useState(14);

  const filtered = useMemo(() => {
    return books.filter(b => {
      const matchQ = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
      const matchG = !genre || b.genre === genre;
      const matchA = !avail || (avail === 'available' ? b.available > 0 : b.available === 0);
      return matchQ && matchG && matchA;
    });
  }, [books, search, genre, avail]);

  const totalPages = Math.ceil(filtered.length / BOOKS_PER_PAGE);
  const pageBooks = filtered.slice((page - 1) * BOOKS_PER_PAGE, page * BOOKS_PER_PAGE);

  const openDetail = (book) => {
    setSelectedBookId(book.id);
    setCurrentPage('book-detail');
  };

  const openRent = (e, book) => {
    e.stopPropagation();
    setRentModal(book);
    setRentDays(14);
  };

  const confirmRent = () => {
    setRentModal(null);
    rentBook();
  };

  const returnDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + rentDays);
    return d.toLocaleDateString('uz-UZ');
  };

  return (
    <div className="fade-in">
      <PageHeader title="Kitob Katalogi" subtitle="Barcha mavjud kitoblar" />

      {/* Search & Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink3)', fontSize: 15 }}>🔍</span>
          <input
            style={{ paddingLeft: 40 }}
            type="text"
            placeholder="Kitob nomi yoki muallif bo'yicha qidiring…"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <select value={genre} onChange={e => { setGenre(e.target.value); setPage(1); }}
          style={{ padding: '10px 14px', border: '1.5px solid var(--cream3)', borderRadius: 'var(--radius)', fontFamily: "'DM Sans',sans-serif", fontSize: 14, background: '#fff', color: 'var(--ink)', outline: 'none', cursor: 'pointer' }}>
          <option value="">Barcha janrlar</option>
          {GENRES.map(g => <option key={g}>{g}</option>)}
        </select>
        <select value={avail} onChange={e => { setAvail(e.target.value); setPage(1); }}
          style={{ padding: '10px 14px', border: '1.5px solid var(--cream3)', borderRadius: 'var(--radius)', fontFamily: "'DM Sans',sans-serif", fontSize: 14, background: '#fff', color: 'var(--ink)', outline: 'none', cursor: 'pointer' }}>
          <option value="">Barchasi</option>
          <option value="available">Mavjud</option>
          <option value="unavailable">Band</option>
        </select>
      </div>

      {/* Grid */}
      {pageBooks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'var(--ink3)' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
          <div style={{ fontSize: 15 }}>Kitob topilmadi</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 20, marginBottom: 32 }}>
          {pageBooks.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} onOpen={openDetail} onRent={openRent} userRole={currentUser?.role} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center', marginTop: 8 }}>
          <PageBtn onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</PageBtn>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <PageBtn key={n} active={n === page} onClick={() => setPage(n)}>{n}</PageBtn>
          ))}
          <PageBtn onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</PageBtn>
        </div>
      )}

      {/* Rent Modal */}
      <Modal open={!!rentModal} onClose={() => setRentModal(null)}>
        {rentModal && (
          <>
            <h3 style={{ fontSize: 20, marginBottom: 6, fontFamily: "'Playfair Display', serif" }}>Kitob ijarasi</h3>
            <p style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 24 }}>{rentModal.title}</p>
            <FormGroup label="Ijara muddati">
              <select value={rentDays} onChange={e => setRentDays(+e.target.value)}>
                {[7, 14, 21, 30].map(d => <option key={d} value={d}>{d} kun</option>)}
              </select>
            </FormGroup>
            <p style={{ fontSize: 13, color: 'var(--ink3)', marginTop: 8 }}>
              Qaytarish sanasi: <strong>{returnDate()}</strong>
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
              <button onClick={() => setRentModal(null)} style={outlineBtn}>Bekor qilish</button>
              <button onClick={confirmRent} style={darkBtn}>✓ Ijaraga olish</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}

function BookCard({ book, index, onOpen, onRent, userRole }) {
  const [hovered, setHovered] = useState(false);
  const bg = COVER_COLORS[index % COVER_COLORS.length];
  return (
    <div
      onClick={() => onOpen(book)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 'var(--radius-lg)',
        overflow: 'hidden', boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow)',
        cursor: 'pointer', border: '1px solid var(--cream3)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        transition: 'transform .22s, box-shadow .22s',
      }}
    >
      <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, position: 'relative', background: bg }}>
        {book.cover}
        <span style={{
          position: 'absolute', top: 10, right: 10,
          fontSize: 10, fontWeight: 600, padding: '3px 8px',
          borderRadius: 20, textTransform: 'uppercase', letterSpacing: '.04em',
          background: book.available > 0 ? 'var(--green-light)' : 'var(--red-light)',
          color: book.available > 0 ? 'var(--green)' : 'var(--red)',
        }}>
          {book.available > 0 ? 'Mavjud' : 'Band'}
        </span>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 14, fontWeight: 600, color: 'var(--ink)', marginBottom: 3, lineHeight: 1.3 }}>
          {book.title}
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink3)', marginBottom: 6 }}>
          {book.author} · {book.year}
        </div>
        <span style={{ fontSize: 11, color: 'var(--amber)', fontWeight: 500, background: 'var(--amber-light)', padding: '2px 8px', borderRadius: 20 }}>
          {book.genre}
        </span>
      </div>
    </div>
  );
}

function PageBtn({ children, active, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: 34, height: 34, borderRadius: 8,
        border: '1.5px solid var(--cream3)',
        background: active ? 'var(--ink)' : '#fff',
        color: active ? '#fff' : 'var(--ink)',
        fontSize: 13, cursor: disabled ? 'default' : 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: "'DM Sans',sans-serif", fontWeight: 500,
        opacity: disabled ? 0.35 : 1,
        transition: 'all .18s',
      }}
    >
      {children}
    </button>
  );
}

const darkBtn = {
  padding: '8px 18px', background: 'var(--ink)', color: '#fff',
  border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif",
  fontSize: 13, fontWeight: 500, cursor: 'pointer',
};
const outlineBtn = {
  padding: '8px 18px', background: 'transparent', color: 'var(--ink2)',
  border: '1.5px solid var(--cream3)', borderRadius: 8,
  fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer',
};
