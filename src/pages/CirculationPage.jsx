import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader, TabNav, SectionCard, FormGroup, TableWrap, Badge } from '../components/UI';

const TABS = [
  { id: 'give', label: '📤 Kitob berish' },
  { id: 'return', label: '📥 Qaytarish' },
  { id: 'all', label: '📋 Barcha ijaralar' },
];

export default function CirculationPage() {
  const { rentals, returnBook, issueBook, showToast } = useApp();
  const [tab, setTab] = useState('give');
  const [bookId, setBookId] = useState('');
  const [userId, setUserId] = useState('');
  const [days, setDays] = useState(14);
  const [returnDate, setReturnDate] = useState('');

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    setReturnDate(d.toLocaleDateString('uz-UZ'));
  }, [days]);

  const handleIssue = () => {
    if (!bookId || !userId) { showToast("Kitob va foydalanuvchi ma'lumotlarini kiriting!"); return; }
    issueBook(bookId);
    setBookId('');
    setUserId('');
  };

  const activeRentals = rentals.filter(r => !r.returned);

  return (
    <div className="fade-in">
      <PageHeader title="Ijara bo'limi" subtitle="Kitob berish va qaytarish" />
      <TabNav tabs={TABS} active={tab} onChange={setTab} />

      {/* Give */}
      {tab === 'give' && (
        <SectionCard title="Yangi ijara rasmiylashtirish">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormGroup label="Kitob ID yoki nomi">
              <input value={bookId} onChange={e => setBookId(e.target.value)} placeholder="Masalan: B001 yoki kitob nomi" />
            </FormGroup>
            <FormGroup label="Foydalanuvchi ID yoki ismi">
              <input value={userId} onChange={e => setUserId(e.target.value)} placeholder="Masalan: U001 yoki foydalanuvchi ismi" />
            </FormGroup>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <FormGroup label="Ijara muddati (kun)">
              <select value={days} onChange={e => setDays(+e.target.value)}>
                <option value={7}>7 kun</option>
                <option value={14}>14 kun</option>
                <option value={21}>21 kun</option>
                <option value={30}>30 kun</option>
              </select>
            </FormGroup>
            <FormGroup label="Qaytarish sanasi">
              <input value={returnDate} readOnly style={{ background: 'var(--cream2)', color: 'var(--ink3)' }} />
            </FormGroup>
          </div>
          <button onClick={handleIssue} style={darkBtn}>✓ Tasdiqlash va berish</button>
        </SectionCard>
      )}

      {/* Return */}
      {tab === 'return' && (
        <>
          <SectionCard title="Kitob qaytarish">
            <div style={{ maxWidth: 500 }}>
              <FormGroup label="Ijara ID yoki kitob nomi">
                <input placeholder="Ijara ID ni kiriting" />
              </FormGroup>
            </div>
            <button onClick={() => showToast('Kitob qaytarilgan deb belgilandi ✓')} style={darkBtn}>
              Qidirish va qaytarish
            </button>
          </SectionCard>
          <TableWrap>
            <table>
              <thead>
                <tr><th>Ijara ID</th><th>Kitob</th><th>Foydalanuvchi</th><th>Berilgan</th><th>Qaytarish</th><th>Holat</th><th>Amal</th></tr>
              </thead>
              <tbody>
                {activeRentals.map(r => (
                  <tr key={r.id}>
                    <td style={{ fontSize: 12 }}>{r.id}</td>
                    <td><strong>{r.bookTitle}</strong></td>
                    <td>{r.userName}</td>
                    <td>{r.issued}</td>
                    <td>{r.due}</td>
                    <td><Badge type={r.overdue ? 'red' : 'green'}>{r.overdue ? "Muddati o'tdi" : 'Faol'}</Badge></td>
                    <td>
                      <button
                        onClick={() => returnBook(r.id)}
                        style={{ padding: '5px 10px', background: 'var(--green-light)', color: 'var(--green)', border: '1px solid rgba(39,101,74,0.2)', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontWeight: 500 }}
                      >
                        ✓ Qaytarildi
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </>
      )}

      {/* All */}
      {tab === 'all' && (
        <TableWrap>
          <table>
            <thead>
              <tr><th>Ijara ID</th><th>Kitob</th><th>Foydalanuvchi</th><th>Berilgan</th><th>Qaytarish</th><th>Muddat</th><th>Holat</th></tr>
            </thead>
            <tbody>
              {rentals.map(r => (
                <tr key={r.id}>
                  <td style={{ fontSize: 12 }}>{r.id}</td>
                  <td><strong>{r.bookTitle}</strong></td>
                  <td>{r.userName}</td>
                  <td>{r.issued}</td>
                  <td>{r.due}</td>
                  <td><Badge type={r.overdue ? 'red' : r.returned ? 'gray' : 'green'}>{r.overdue ? "Muddati o'tdi" : r.returned ? 'Qaytarildi' : 'Faol'}</Badge></td>
                  <td><Badge type={r.returned ? 'gray' : 'amber'}>{r.returned ? 'Tugadi' : 'Davom etmoqda'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      )}
    </div>
  );
}

const darkBtn = { padding: '8px 18px', background: 'var(--ink)', color: '#fff', border: 'none', borderRadius: 8, fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer' };
