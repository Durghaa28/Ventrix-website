import { useState, useEffect } from 'react';
import { NavLink, Navigate, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { isAdminLoggedIn, setAdminLoggedIn } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import '../styles/admin.css';

const adminLinks = [
  { label: 'Overview', path: '/admin/dashboard', end: true },
  { label: 'Applications', path: '/admin/dashboard/applications' },
  { label: 'Enquiries', path: '/admin/dashboard/enquiries' },
  { label: 'Jobs', path: '/admin/dashboard/jobs' },
  { label: 'Portfolio', path: '/admin/dashboard/portfolio' },
  { label: 'Waitlist', path: '/admin/dashboard/waitlist' },
  { label: 'Content', path: '/admin/dashboard/content' },
];

// Layout for all admin pages: sidebar + the selected page (<Outlet />)
function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setPageMeta('Admin Dashboard (Demo) | Ventrix Technologies', 'Demo admin dashboard for the Ventrix frontend prototype.');
  }, []);

  // Close the mobile sidebar after moving to another page
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Protect the dashboard: not logged in -> back to the login page
  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin" replace />;
  }

  function handleLogout() {
    setAdminLoggedIn(false);
    navigate('/admin');
  }

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Admin navigation">
        <Link to="/" className="admin-logo" aria-label="Back to website"><Logo /></Link>
        <nav>
          <ul>
            {adminLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.end}
                  className={({ isActive }) => (isActive ? 'admin-link active' : 'admin-link')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <button className="admin-link admin-logout" onClick={handleLogout}>Logout</button>
            </li>
          </ul>
        </nav>
        <p className="admin-note">Demo only. Data is stored in this browser (localStorage).</p>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle admin menu"
            aria-expanded={sidebarOpen}
          >
            &#9776; Menu
          </button>
          <span className="admin-topbar-title">Admin Dashboard (Demo)</span>
          <Link to="/" className="btn btn-ghost btn-sm">View website</Link>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
