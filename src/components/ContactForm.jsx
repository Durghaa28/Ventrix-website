import { useState } from 'react';
import FormField from './FormField.jsx';
import { addData, createId } from '../utils/storage.js';
import { isValidEmail, isValidPhone } from '../utils/validation.js';
import { INTEREST_OPTIONS, CONSENT_TEXT } from '../config.js';
import ConsentBox from './ConsentBox.jsx';
import '../styles/forms.css';

const emptyForm = { name: '', email: '', phone: '', company: '', interest: '', message: '', consent: false };

// Enquiry form. Submitted enquiries are saved in localStorage and shown in the admin dashboard.
function ContactForm({ title = 'Send us an enquiry', subtitle }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(''); // '', 'success' or 'error'
  const [statusText, setStatusText] = useState('');

  // Runs for every keystroke: updates the matching field in state
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' }); // clear the error while the user fixes it
    }
  }

  // Returns an object like { email: 'Enter a valid email' }
  function validate() {
    const newErrors = {};
    if (formData.name.trim() === '') {
      newErrors.name = 'Please enter your name.';
    }
    if (formData.email.trim() === '') {
      newErrors.email = 'Please enter your email.';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.trim() === '') {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit mobile number (optionally with +91).';
    }
    if (!formData.consent) {
      newErrors.consent = 'Please tick the consent box so we can respond to your enquiry.';
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Please write a message of at least 10 characters.';
    }
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setStatus('error');
      setStatusText('Please fix the highlighted fields and try again.');
      return;
    }

    const enquiry = {
      id: createId(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      company: formData.company.trim(),
      interest: formData.interest,
      message: formData.message.trim(),
      source: 'Contact form',
      status: 'New',
      consentGiven: true,
      consentText: CONSENT_TEXT,
      submittedAt: new Date().toISOString(),
    };

    const saved = addData('enquiries', enquiry);
    if (saved === null) {
      setStatus('error');
      setStatusText('Could not save your enquiry in this browser. Please try again.');
      return;
    }

    setStatus('success');
    setStatusText('Thank you! Your enquiry was saved in this browser (demo). No email or WhatsApp message was sent.');
    setFormData(emptyForm); // reset the form
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <h3>{title}</h3>
      {subtitle && <p className="form-subtitle">{subtitle}</p>}

      {status !== '' && (
        <div className={`form-status form-status-${status}`} role={status === 'error' ? 'alert' : 'status'}>
          {statusText}
        </div>
      )}

      <div className="form-row">
        <FormField label="Name" name="name" error={errors.name} required>
          <input id="name" name="name" type="text" value={formData.name} onChange={handleChange}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} autoComplete="name" />
        </FormField>
        <FormField label="Email" name="email" error={errors.email} required>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} autoComplete="email" />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Phone" name="phone" error={errors.phone} required>
          <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} autoComplete="tel" />
        </FormField>
        <FormField label="Company" name="company">
          <input id="company" name="company" type="text" value={formData.company} onChange={handleChange} autoComplete="organization" />
        </FormField>
      </div>

      <FormField label="Product / service interest" name="interest">
        <select id="interest" name="interest" value={formData.interest} onChange={handleChange}>
          <option value="">Select an option</option>
          {INTEREST_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </FormField>

      <FormField label="Message" name="message" error={errors.message} required>
        <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}></textarea>
      </FormField>

      <ConsentBox name="consent" checked={formData.consent} onChange={handleChange} error={errors.consent} />

      <button type="submit" className="btn btn-primary btn-block">Send Enquiry</button>
    </form>
  );
}

export default ContactForm;
