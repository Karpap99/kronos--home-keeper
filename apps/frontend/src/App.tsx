import { useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import './App.css';
import { getStoredToken } from './api/client';
import { Layout } from './components/Layout';
import { AuthPage } from './pages/AuthPage';
import { DeviceDetailPage } from './pages/DeviceDetailPage';
import { DevicesPage } from './pages/DevicesPage';
import { MainPage } from './pages/MainPage';
import { fetchCurrentUser } from './store/authSlice';
import { useAppDispatch, useAppSelector } from './store/hooks';

function RequireAuth() {
  const { token, user, status } = useAppSelector((state) => state.auth);

  if (user) {
    return <Outlet />;
  }

  if (token && (status === 'idle' || status === 'loading')) {
    return (
      <div className="auth-loading" role="status">
        Restoring your session...
      </div>
    );
  }

  return <Navigate to="/auth" replace />;
}

function AuthRoute() {
  const { token, user, status } = useAppSelector((state) => state.auth);

  if (user) {
    return <Navigate to="/" replace />;
  }

  if (token && (status === 'idle' || status === 'loading')) {
    return (
      <div className="auth-loading" role="status">
        Restoring your session...
      </div>
    );
  }

  return <AuthPage />;
}

function AppRoutes() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (getStoredToken()) {
      void dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/auth" element={<AuthRoute />} />
      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/devices/:deviceId" element={<DeviceDetailPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
