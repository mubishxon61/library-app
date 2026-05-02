import React from 'react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  return (
    <div style={{
      position: 'fixed', bottom: 28, right: 28, zIndex: 999,
      background: 'var(--ink)', color: 'var(--cream)',
      padding: '12px 20px', borderRadius: 'var(--radius)',
      fontSize: 13, fontWeight: 500,
      boxShadow: 'var(--shadow-lg)',
      transform: toast.show ? 'translateY(0)' : 'translateY(80px)',
      opacity: toast.show ? 1 : 0,
      transition: 'transform .3s, opacity .3s',
      pointerEvents: 'none',
    }}>
      {toast.msg}
    </div>
  );
}
