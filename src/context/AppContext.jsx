import React, { createContext, useContext, useState, useCallback } from 'react';
import { BOOKS, USERS, INITIAL_RENTALS } from '../data/data';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('catalog');
  const [books, setBooks] = useState(BOOKS);
  const [users, setUsers] = useState(USERS);
  const [rentals, setRentals] = useState(INITIAL_RENTALS);
  const [toast, setToast] = useState({ show: false, msg: '' });
  const [selectedBookId, setSelectedBookId] = useState(null);

  const showToast = useCallback((msg) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast({ show: false, msg: '' }), 3000);
  }, []);

  const login = useCallback((email, password) => {
    if (password.length < 8) return false;
    if (email.toLowerCase().includes('admin')) {
      setCurrentUser({ name: 'Admin Kutubxonachi', email: 'admin@kitob.uz', role: 'admin', initials: 'AK' });
      setCurrentPage('dashboard');
    } else {
      setCurrentUser({ name: 'Ali Valiyev', email: 'user@kitob.uz', role: 'user', initials: 'AV' });
      setCurrentPage('catalog');
    }
    return true;
  }, []);

  const register = useCallback((password) => {
    if (password.length < 8) return false;
    setCurrentUser({ name: 'Yangi Foydalanuvchi', email: 'new@kitob.uz', role: 'user', initials: 'YF' });
    setCurrentPage('catalog');
    return true;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setCurrentPage('catalog');
    setSelectedBookId(null);
  }, []);

  const returnBook = useCallback((id) => {
    setRentals(prev => prev.map(r => r.id === id ? { ...r, returned: true } : r));
    showToast("Kitob qaytarildi deb belgilandi ✓");
  }, [showToast]);

  const issueBook = useCallback((bookTitle) => {
    showToast(`"${bookTitle}" kitob muvaffaqiyatli berildi ✓`);
  }, [showToast]);

  const rentBook = useCallback(() => {
    showToast('Kitob muvaffaqiyatli ijaraga olindi ✓');
  }, [showToast]);

  const saveBook = useCallback(() => {
    showToast("Kitob ma'lumotlari saqlandi ✓");
  }, [showToast]);

  const deleteBook = useCallback(() => {
    showToast("Kitob o'chirildi (soft delete) ✓");
  }, [showToast]);

  const toggleUserStatus = useCallback((userId, name, currentStatus) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: currentStatus === 'active' ? 'blocked' : 'active' } : u));
    showToast(currentStatus === 'active' ? `${name} bloklandi` : `${name} blokdan chiqarildi`);
  }, [showToast]);

  return (
    <AppContext.Provider value={{
      currentUser, currentPage, setCurrentPage,
      books, users, rentals,
      toast, showToast,
      selectedBookId, setSelectedBookId,
      login, register, logout,
      returnBook, issueBook, rentBook,
      saveBook, deleteBook, toggleUserStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
