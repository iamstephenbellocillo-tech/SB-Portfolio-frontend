import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import AdminBar from './components/AdminBar';
import AdminNavbar from './components/AdminNavbar';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/Login';
import AdminPortfolio from './pages/admin/Portfolio';
import AdminAbout from './pages/admin/About';

function PublicLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />
      <AdminBar />
      {children}
    </div>
  );
}

function AdminLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <AdminNavbar />
      {children}
    </div>
  );
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/admin/login" replace />;
  return <AdminLayout>{children}</AdminLayout>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public — audience only */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/portfolio" element={<PublicLayout><Portfolio /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

          {/* Admin */}
          <Route path="/admin" element={<Navigate to="/admin/portfolio" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/portfolio"
            element={<AdminRoute><AdminPortfolio /></AdminRoute>}
          />
          <Route
            path="/admin/about"
            element={<AdminRoute><AdminAbout /></AdminRoute>}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
