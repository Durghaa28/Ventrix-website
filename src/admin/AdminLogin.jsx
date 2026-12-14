import { useState, useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import FormField from '../components/FormField.jsx';
import { ADMIN_DEMO } from '../config.js';
import { isAdminLoggedIn, setAdminLoggedIn } from '../utils/storage.js';
import { isValidEmail } from '../utils/validation.js';
import { setPageMeta } from '../utils/seo.js';
import '../styles/forms.css';
import '../styles/admin.css';

// Turns text into a SHA-256 hex string using the browser's built-in Web Crypto API
async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

// DEMO login. Only a hash of the password is in the code, never the password itself.
// This is still NOT real security: real authentication needs a server (see README).
function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [checking, setChecking] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setPageMeta('Admin Login (Demo) | Ventrix Technologies', 'Demo admin login for the Ventrix frontend prototype.');
  }, []);

  // Already logged in? Go straight to the dashboard.
  if (isAdminLoggedIn()) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (email.trim() === '') {
      newErrors.email = 'Please enter your email.';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (password === '') {
      newErrors.password = 'Please enter your password.';
    }
    setErrors(newErrors);
    setLoginError('');
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setChecking(true);
    try {
      const passwordHash = await sha256(password);
      const emailMatches = email.trim().toLowerCase() === ADMIN_DEMO.email;
      if (emailMatches && passwordHash === ADMIN_DEMO.passwordHash) {
        setAdminLoggedIn(true);
        navigate('/admin/dashboard');
      } else {
        setLoginError('Incorrect email or password. Please check the credentials provided by the Ventrix team.');
      }
    } catch (error) {
      // crypto.subtle only exists on https or localhost
      setLoginError('Login needs a secure connection (https or localhost). Please open the site in a secure browser context.');
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit} noValidate>
        <Link to="/" className="login-logo" aria-label="Back to website"><Logo /></Link>
        <h1>Admin login</h1>
        <p className="form-subtitle">Demo dashboard for the Ventrix prototype.</p>

        {loginError && <div className="form-status form-status-error" role="alert">{loginError}</div>}

        <FormField label="Email" name="email" error={errors.email} required>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} autoComplete="username" />
        </FormField>
        <FormField label="Password" name="password" error={errors.password} required>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} autoComplete="current-password" />
        </FormField>

        <button type="submit" className="btn btn-primary btn-block" disabled={checking}>
          {checking ? 'Checking...' : 'Log in'}
        </button>

        <p className="login-help">
          Test credentials are not shown on this page. They are shared privately with the reviewer (see the README).
          Frontend demo only: not secure authentication.
        </p>
      </form>
    </main>
  );
}

export default AdminLogin;
