import { NavLink, Outlet } from 'react-router-dom';

/**
 * Layout Component — the "shell" of the application.
 *
 * WHAT IS <Outlet />?
 * React Router renders the matched child route's component
 * inside <Outlet />. So the sidebar stays fixed while the
 * content area changes based on the URL.
 *
 * WHAT IS <NavLink>?
 * Like <a> but for React Router. It adds an "active" class
 * automatically when the current URL matches the link's path.
 */
export default function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>StockControl</h1>
          <span className="sidebar-subtitle">Manufacturing Manager</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">📦</span>
            Products
          </NavLink>
          <NavLink to="/raw-materials" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">🧱</span>
            Raw Materials
          </NavLink>
          <NavLink to="/suggestions" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <span className="nav-icon">⚡</span>
            Production Suggestions
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <span>Projedata Test</span>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
