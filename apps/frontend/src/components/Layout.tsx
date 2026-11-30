import { NavLink, Outlet } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export function Layout() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-brand">Kronos</div>
        <nav className="topbar-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/devices"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Smart Devices
          </NavLink>
        </nav>
        <div className="topbar-account">
          {user && <span className="muted">{user.email}</span>}
          <button
            type="button"
            className="logout-btn"
            onClick={() => dispatch(logout())}
          >
            Sign Out
          </button>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
