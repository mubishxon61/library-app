import React from 'react';
import { PageHeader, SectionCard, Badge } from '../components/UI';

const stats = [
  { icon: '📚', value: '247', label: 'Jami kitoblar', delta: '↑ 12 bu oy', up: true },
  { icon: '👥', value: '583', label: 'Foydalanuvchilar', delta: '↑ 34 bu oy', up: true },
  { icon: '🔄', value: '91', label: 'Faol ijaralar', delta: '↑ 8 bugun', up: true },
  { icon: '⚠️', value: '14', label: "Muddati o'tgan", delta: '↑ 3 bugun', up: false },
];

const topBooks = [
  ["O'tkan kunlar", "Abdulla Qodiriy", 48, true],
  ["Clean Code", "Robert C. Martin", 41, false],
  ["Atomik Odatlar", "James Clear", 39, true],
  ["Mehrobdan Chayon", "Abdulla Qodiriy", 35, true],
  ["Python Dasturlash", "Eric Matthes", 29, false],
];

export default function DashboardPage() {
  return (
    <div className="fade-in">
      <PageHeader title="Dashboard" subtitle="Kutubxona statistikasi" />

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: '#fff', borderRadius: 'var(--radius-lg)',
            padding: '20px 22px', border: '1px solid var(--cream3)',
            boxShadow: 'var(--shadow)',
          }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{s.icon}</div>
            <div style={{
              fontSize: 30, fontWeight: 700, fontFamily: "'Playfair Display',serif",
              color: s.up ? 'var(--ink)' : 'var(--red)',
            }}>
              {s.value}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>{s.label}</div>
            <div style={{ fontSize: 11, marginTop: 6, fontWeight: 500, color: s.up ? 'var(--green)' : 'var(--red)' }}>
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Top Books */}
      <SectionCard title="Eng ko'p o'qiladigan kitoblar">
        <div style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--cream3)', overflow: 'hidden' }}>
          <table>
            <thead>
              <tr>
                <th>#</th><th>Kitob nomi</th><th>Muallif</th><th>Ijara soni</th><th>Holat</th>
              </tr>
            </thead>
            <tbody>
              {topBooks.map(([title, author, count, avail], i) => (
                <tr key={title}>
                  <td>{i + 1}</td>
                  <td><strong>{title}</strong></td>
                  <td>{author}</td>
                  <td>{count}</td>
                  <td><Badge type={avail ? 'green' : 'red'}>{avail ? 'Mavjud' : 'Band'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
