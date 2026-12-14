import { useState } from 'react';
import FormField from './FormField.jsx';
import { addData, createId } from '../utils/storage.js';
import { isValidEmail } from '../utils/validation.js';
import { INTEREST_OPTIONS, CONSENT_TEXT } from '../config.js';
import ConsentBox from './ConsentBox.jsx';
import '../styles/forms.css';

// Waitlist sign-up. Consent checkbox is required before saving.
function WaitlistForm() {
  const [formData, setFormData] = useState({ name: '', email: '', interest: '', consent: false });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (formData.name.trim() === '') newErrors.name = 'Please enter your name.';
    if (formData.email.trim() === '') {
      newErrors.email = 'Please enter your email.';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.consent) newErrors.consent = 'Please tick the consent box to join the waitlist.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setMessage({ type: 'error', text: 'Please fix the highlighted fields.' });
      return;
    }

    const entry = {
      id: createId(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      interest: formData.interest,
      consentGiven: true,
      consentText: CONSENT_TEXT,
      submittedAt: new Date().toISOString(),
    };
    if (addData('waitlist', entry) === null) {
      setMessage({ type: 'error', text: 'Could not save your sign-up in this browser. Please try again.' });
      return;
    }
    setFormData({ name: '', email: '', interest: '', consent: false });
    setMessage({ type: 'success', text: 'You are on the waitlist. We will contact you when access opens (demo: saved in this browser only).' });
  }

  return (
    <form className="form-card waitlist-form" onSubmit={handleSubmit} noValidate>
      <h3>Join the waitlist</h3>
      <p className="form-subtitle">Be first to access our upcoming AI products and exclusive features.</p>

      {message.text && (
        <div className={`form-status form-status-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
          {message.text}
        </div>
      )}

      <div className="form-row">
        <FormField label="Name" name="name" htmlFor="waitlist-name" error={errors.name} required>
          <input id="waitlist-name" name="name" type="text" value={formData.name} onChange={handleChange} autoComplete="name" />
        </FormField>
        <FormField label="Email" name="email" htmlFor="waitlist-email" error={errors.email} required>
          <input id="waitlist-email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" />
        </FormField>
      </div>

      <FormField label="Interested in" name="interest" htmlFor="waitlist-interest">
        <select id="waitlist-interest" name="interest" value={formData.interest} onChange={handleChange}>
          <option value="">Select an option</option>
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </FormField>

      <ConsentBox name="consent" checked={formData.consent} onChange={handleChange} error={errors.consent} />

      <button type="submit" className="btn btn-primary btn-block">Join Waitlist</button>
    </form>
  );
}

export default WaitlistForm;
