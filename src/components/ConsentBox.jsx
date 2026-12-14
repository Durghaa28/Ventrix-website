import { Link } from 'react-router-dom';
import { CONSENT_TEXT } from '../config.js';
import '../styles/forms.css';

function ConsentBox({ name, checked, onChange, error }) {
  return (
    <div className="form-field consent-field">
      <label className="consent-label">
        <input type="checkbox" name={name} checked={checked} onChange={onChange} aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined} />
        <span>{CONSENT_TEXT} <Link to="/privacy">Privacy notice</Link></span>
      </label>
      {error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}
    </div>
  );
}

export default ConsentBox;
