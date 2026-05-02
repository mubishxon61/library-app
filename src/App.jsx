import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import AuthPage from './pages/AuthPage';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import CatalogPage from './pages/CatalogPage';
import BookDetailPage from './pages/BookDetailPage';
import ProfilePage from './pages/ProfilePage';
import DashboardPage from './pages/DashboardPage';
import BooksManagePage from './pages/BooksManagePage';
import UsersManagePage from './pages/UsersManagePage';
import CirculationPage from './pages/CirculationPage';

function PageRenderer() {
  const { currentPage } = useApp();
  switch (currentPage) {
    case 'catalog': return <CatalogPage />;
    case 'book-detail': return <BookDetailPage />;
    case 'profile': return <ProfilePage />;
    case 'dashboard': return <DashboardPage />;
    case 'books-manage': return <BooksManagePage />;
    case 'users-manage': return <UsersManagePage />;
    case 'circulation': return <CirculationPage />;
    default: return <CatalogPage />;
  }
}

function AppLayout() {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <AuthPage />;
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ marginLeft: 240, flex: 1, padding: '32px 36px', minHeight: '100vh' }}>
        <PageRenderer />
      </main>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
