import { useState } from 'react';
import FormField from '../components/FormField.jsx';
import { getSiteContent, saveSiteContent } from '../utils/storage.js';
import { defaultSiteContent } from '../data/siteContent.js';
import { isValidEmail } from '../utils/validation.js';

// Admin page to edit the main website text.
// Changes are saved in THIS browser only, so other visitors do not see them until a backend exists.
function Content() {
  const [form, setForm] = useState(() => getSiteContent());
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ type: '', text: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setMessage({ type: '', text: '' });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  function handleSave(event) {
    event.preventDefault();
    const newErrors = {};
    if (form.heroTitle.trim() === '') newErrors.heroTitle = 'The headline cannot be empty.';
    if (form.heroTitle.trim().length > 120) newErrors.heroTitle = 'Keep the headline under 120 characters.';
    if (form.heroSubtitle.trim() === '') newErrors.heroSubtitle = 'The subtitle cannot be empty.';
    if (form.heroSubtitle.trim().length > 300) newErrors.heroSubtitle = 'Keep the subtitle under 300 characters.';
    if (!isValidEmail(form.contactEmail)) newErrors.contactEmail = 'Enter a valid email address.';
    if (form.location.trim() === '') newErrors.location = 'The location cannot be empty.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setMessage({ type: 'error', text: 'Please fix the highlighted fields.' });
      return;
    }

    const cleaned = {
      heroTitle: form.heroTitle.trim(),
      heroSubtitle: form.heroSubtitle.trim(),
      contactEmail: form.contactEmail.trim(),
      location: form.location.trim(),
    };
    if (saveSiteContent(cleaned)) {
      setMessage({ type: 'success', text: 'Saved in this browser. Open the website to see the change.' });
    } else {
      setMessage({ type: 'error', text: 'Could not save. Your browser storage may be full or blocked.' });
    }
  }

  function handleRestore() {
    if (window.confirm('Restore the original website text? Your edits will be lost.')) {
      saveSiteContent(defaultSiteContent);
      setForm(defaultSiteContent);
      setErrors({});
      setMessage({ type: 'success', text: 'Original text restored.' });
    }
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Website content</h1>
        <button className="btn btn-outline btn-sm" type="button" onClick={handleRestore}>Restore original text</button>
      </div>

      <div className="notice-box">
        <strong>Pending company approval.</strong> Edits here are saved only in this browser (localStorage).
        They are not sent to a server, so visitors on other devices will not see them.
        Phone and WhatsApp numbers are set in <code>src/config.js</code> and are not editable here.
      </div>

      <form className="form-card content-form" onSubmit={handleSave} noValidate>
        {message.text && (
          <div className={`form-status form-status-${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
            {message.text}
          </div>
        )}

        <FormField label="Home page headline" name="heroTitle" error={errors.heroTitle} required>
          <input id="heroTitle" name="heroTitle" type="text" value={form.heroTitle} onChange={handleChange} />
        </FormField>

        <FormField label="Home page subtitle" name="heroSubtitle" error={errors.heroSubtitle} required>
          <textarea id="heroSubtitle" name="heroSubtitle" rows="3" value={form.heroSubtitle} onChange={handleChange}></textarea>
        </FormField>

        <FormField label="Contact email" name="contactEmail" error={errors.contactEmail} required>
          <input id="contactEmail" name="contactEmail" type="email" value={form.contactEmail} onChange={handleChange} />
        </FormField>

        <FormField label="Location" name="location" error={errors.location} required>
          <input id="location" name="location" type="text" value={form.location} onChange={handleChange} />
        </FormField>

        <button type="submit" className="btn btn-primary btn-block">Save changes</button>
      </form>
    </div>
  );
}

export default Content;
