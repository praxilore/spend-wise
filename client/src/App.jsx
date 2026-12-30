import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  const { user } = useAuth();
  if (user === undefined) return <p className="p-8">Loading…</p>;
  const guest = (page) => (user ? <Navigate to="/" replace /> : page);
  return (
    <Routes>
      <Route path="/*" element={user ? <DashboardPage /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={guest(<AuthPage key="login" />)} />
      <Route path="/register" element={guest(<AuthPage key="register" signup />)} />
      
    </Routes>
  );
}
