import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHeader, Badge, TableWrap } from '../components/UI';

export default function UsersManagePage() {
  const { users, toggleUserStatus } = useApp();

  return (
    <div className="fade-in">
      <PageHeader title="Foydalanuvchilar" subtitle="Barcha ro'yxatdan o'tgan kitobxonlar" />
      <TableWrap>
        <table>
          <thead>
            <tr><th>ID</th><th>Ism-familiya</th><th>Email</th><th>Telefon</th><th>Ijaralar</th><th>Holat</th><th>Amallar</th></tr>
          </thead>
          <tbody>
            {users.map(u => {
              const initials = u.name.split(' ').map(w => w[0]).join('');
              return (
                <tr key={u.id}>
                  <td style={{ fontSize: 12, color: 'var(--ink3)' }}>{u.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: 'var(--amber)', color: '#fff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 600, flexShrink: 0,
                      }}>
                        {initials}
                      </div>
                      <strong>{u.name}</strong>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                  <td>{u.rentals}</td>
                  <td><Badge type={u.status === 'active' ? 'green' : 'red'}>{u.status === 'active' ? 'Faol' : 'Bloklangan'}</Badge></td>
                  <td>
                    {u.status === 'active' ? (
                      <button
                        onClick={() => toggleUserStatus(u.id, u.name, u.status)}
                        style={{ padding: '5px 10px', background: 'var(--red-light)', color: 'var(--red)', border: '1px solid rgba(192,57,43,0.2)', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontWeight: 500 }}
                      >
                        🚫 Blok
                      </button>
                    ) : (
                      <button
                        onClick={() => toggleUserStatus(u.id, u.name, u.status)}
                        style={{ padding: '5px 10px', background: 'var(--green-light)', color: 'var(--green)', border: '1px solid rgba(39,101,74,0.2)', borderRadius: 6, cursor: 'pointer', fontSize: 11, fontWeight: 500 }}
                      >
                        ✓ Faollashtir
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
    </div>
  );
}
