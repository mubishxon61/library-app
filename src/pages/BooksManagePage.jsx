import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader, Badge, Modal, FormGroup, TableWrap } from '../components/UI';
import { GENRES } from '../data/data';

export default function BooksManagePage() {
  const { books, saveBook, deleteBook, showToast } = useApp();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [addModal, setAddModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editBook, setEditBook] = useState(null);

  const [form, setForm] = useState({ title: '', author: '', genre: 'Badiiy', copies: 3, annotation: '', cover: '📖', year: 2020 });

  const filtered = books.filter(b => {
    const matchQ = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    const matchG = !genre || b.genre === genre;
    return matchQ && matchG;
  });

  const openEdit = (book) => {
    setEditBook(book);
    setForm({ title: book.title, author: book.author, genre: book.genre, copies: book.copies, annotation: book.annotation, cover: book.cover, year: book.year });
    setAddModal(true);
  };

  const handleSave = () => {
    setAddModal(false);
    setEditBook(null);
    saveBook();
  };

  const handleDelete = () => {
    setDeleteModal(false);
    deleteBook();
  };

  return (
    <div className="fade-in">
      <PageHeader
        title="Kitoblar boshqaruvi"
        subtitle="Barcha kitoblarni ko'rish, qo'shish va tahrirlash"
        action={
          <button
            onClick={() => { setEditBook(null); setForm({ title: '', author: '', genre: 'Badiiy', copies: 3, annotation: '', cover: '📖', year: 2020 }); setAddModal(true); }}
            style={{ padding: '8px 18px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' }}
          >
            + Kitob qo'shish
          </button>
        }
      />

      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink3)' }}>🔍</span>
          <input style={{ paddingLeft: 40 }} placeholder="Kitob qidirish…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select value={genre} onChange={e => setGenre(e.target.value)}
          style={{ padding: '10px 14px', border: '1.5px solid var(--cream3)', borderRadius: 'var(--radius)', fontFamily: "'DM Sans',sans-serif", fontSize: 14, background: '#fff', outline: 'none', cursor: 'pointer' }}>
          <option value="">Barcha janrlar</option>
          {GENRES.map(g => <option key={g}>{g}</option>)}
        </select>
      </div>

      <TableWrap>
        <table>
          <thead>
            <tr><th>ID</th><th>Kitob</th><th>Muallif</th><th>Janr</th><th>Nusxalar</th><th>Mavjud</th><th>Amallar</th></tr>
          </thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.id}>
                <td style={{ fontSize: 12, color: 'var(--ink3)' }}>{b.id}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{b.cover}</span>
                    <strong>{b.title}</strong>
                  </div>
                </td>
                <td>{b.author}</td>
                <td><Badge type="amber">{b.genre}</Badge></td>
                <td>{b.copies}</td>
                <td><Badge type={b.available > 0 ? 'green' : 'red'}>{b.available}</Badge></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={() => openEdit(b)} style={smOutline}>✏️</button>
                    <button onClick={() => setDeleteModal(true)} style={smDanger}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </TableWrap>

      {/* Add/Edit Modal */}
      <Modal open={addModal} onClose={() => setAddModal(false)}>
        <h3 style={{ fontSize: 20, marginBottom: 6, fontFamily: "'Playfair Display',serif" }}>
          {editBook ? 'Kitobni tahrirlash' : "Yangi kitob qo'shish"}
        </h3>
        <p style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 24 }}>Kitob ma'lumotlarini to'ldiring</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <FormGroup label="Kitob nomi">
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Kitob nomi" />
          </FormGroup>
          <FormGroup label="Muallif">
            <input value={form.author} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} placeholder="Muallif ismi" />
          </FormGroup>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <FormGroup label="Janr">
            <select value={form.genre} onChange={e => setForm(f => ({ ...f, genre: e.target.value }))}>
              {GENRES.map(g => <option key={g}>{g}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Nusxalar soni">
            <input type="number" value={form.copies} onChange={e => setForm(f => ({ ...f, copies: +e.target.value }))} min={1} />
          </FormGroup>
        </div>
        <FormGroup label="Annotatsiya">
          <textarea rows={4} value={form.annotation} onChange={e => setForm(f => ({ ...f, annotation: e.target.value }))} placeholder="Kitob haqida qisqacha ma'lumot…" style={{ resize: 'vertical' }} />
        </FormGroup>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <FormGroup label="Muqova (emoji)">
            <input value={form.cover} onChange={e => setForm(f => ({ ...f, cover: e.target.value }))} placeholder="📖" />
          </FormGroup>
          <FormGroup label="Nashriyot yili">
            <input type="number" value={form.year} onChange={e => setForm(f => ({ ...f, year: +e.target.value }))} min={1900} max={2025} />
          </FormGroup>
        </div>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 24 }}>
          <button onClick={() => setAddModal(false)} style={outlineBtn}>Bekor qilish</button>
          <button onClick={handleSave} style={darkBtn}>Saqlash</button>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal open={deleteModal} onClose={() => setDeleteModal(false)} maxWidth={380}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🗑️</div>
          <h3 style={{ fontSize: 20, marginBottom: 6, fontFamily: "'Playfair Display',serif" }}>O'chirilsinmi?</h3>
          <p style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 24 }}>Bu amal bekor qilinmaydi (soft delete)</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={() => setDeleteModal(false)} style={outlineBtn}>Yo'q</button>
            <button onClick={handleDelete} style={dangerBtn}>Ha, o'chirish</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

const smOutline = { padding: '5px 10px', background: 'transparent', border: '1.5px solid var(--cream3)', borderRadius: 6, cursor: 'pointer', fontSize: 13 };
const smDanger = { padding: '5px 10px', background: 'var(--red-light)', color: 'var(--red)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 6, cursor: 'pointer', fontSize: 13 };
const darkBtn = { padding: '8px 18px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' };
const outlineBtn = { padding: '8px 18px', background: 'transparent', color: 'var(--ink2)', border: '1.5px solid var(--cream3)', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, cursor: 'pointer' };
const dangerBtn = { padding: '8px 18px', background: 'var(--red-light)', color: 'var(--red)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, cursor: 'pointer' };
