import { NavLink, Outlet } from 'react-router-dom';

export function Layout() {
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
          <NavLink
            to="/auth"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Auth
          </NavLink>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
