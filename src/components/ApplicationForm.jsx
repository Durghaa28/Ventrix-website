import { useState, useEffect } from 'react';
import FormField from './FormField.jsx';
import { addData, createId } from '../utils/storage.js';
import { isValidEmail, isValidPhone, validateResume } from '../utils/validation.js';
import { MAX_RESUME_SIZE_MB, CONSENT_TEXT } from '../config.js';
import ConsentBox from './ConsentBox.jsx';
import '../styles/forms.css';

function ApplicationForm({ jobs, selectedJobId }) {
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', qualification: '', jobId: selectedJobId || '', coverLetter: '', consent: false,
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0); 
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [statusText, setStatusText] = useState('');
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    if (selectedJobId) {
      setFormData((previous) => ({ ...previous, jobId: selectedJobId }));
    }
  }, [selectedJobId]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  function handleFileChange(event) {
    const file = event.target.files[0] || null;
    setResumeFile(file);
    if (file) {
      setErrors({ ...errors, resume: validateResume(file) });
    }
  }

  function validate() {
    const newErrors = {};
    if (formData.fullName.trim() === '') {
      newErrors.fullName = 'Please enter your full name.';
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
    if (formData.qualification.trim() === '') {
      newErrors.qualification = 'Please enter your qualification.';
    }
    if (formData.jobId === '') {
      newErrors.jobId = 'Please select a job position.';
    }
    if (!formData.consent) {
      newErrors.consent = 'Please tick the consent box so we can process your application.';
    }
    const resumeError = validateResume(resumeFile);
    if (resumeError) {
      newErrors.resume = resumeError;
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

    const selectedJob = jobs.find((job) => job.id === formData.jobId);
    const application = {
      id: createId(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      qualification: formData.qualification.trim(),
      jobId: formData.jobId,
      jobTitle: selectedJob ? selectedJob.title : 'Unknown position',
      resumeName: resumeFile.name,
      resumeSize: resumeFile.size,
      coverLetter: formData.coverLetter.trim(),
      status: 'New',
      consentGiven: true,
      consentText: CONSENT_TEXT,
      submittedAt: new Date().toISOString(),
    };

    const saved = addData('applications', application);
    if (saved === null) {
      setStatus('error');
      setStatusText('Could not save your application in this browser. Please try again.');
      return;
    }

    setSubmittedId(application.id.toUpperCase());
    setStatus('success');
    setStatusText('');
    setFormData({ fullName: '', email: '', phone: '', qualification: '', jobId: '', coverLetter: '', consent: false });
    setResumeFile(null);
    setFileInputKey(fileInputKey + 1);
  }

  if (status === 'success') {
    return (
      <div className="form-card form-confirmation" role="status">
        <div className="confirm-icon" aria-hidden="true">&#10003;</div>
        <h3>Application received</h3>
        <p>
          Your application was saved in this demo (reference <strong>{submittedId}</strong>). You can see it in the admin
          dashboard. No email was sent and nothing was uploaded to a server.
        </p>
        <button className="btn btn-outline" onClick={() => setStatus('')}>
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <h3>Apply for a position</h3>
      <p className="form-subtitle">Fields marked * are required.</p>

      {status === 'error' && (
        <div className="form-status form-status-error" role="alert">{statusText}</div>
      )}

      <div className="form-row">
        <FormField label="Full name" name="fullName" error={errors.fullName} required>
          <input id="fullName" name="fullName" type="text" value={formData.fullName} onChange={handleChange}
            aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? 'fullName-error' : undefined} autoComplete="name" />
        </FormField>
        <FormField label="Email" name="email" error={errors.email} required>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} autoComplete="email" />
        </FormField>
      </div>

      <div className="form-row">
        <FormField label="Phone number" name="phone" error={errors.phone} required>
          <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} autoComplete="tel" />
        </FormField>
        <FormField label="Qualification" name="qualification" error={errors.qualification} required>
          <input id="qualification" name="qualification" type="text" placeholder="e.g. MCA" value={formData.qualification} onChange={handleChange}
            aria-invalid={!!errors.qualification} aria-describedby={errors.qualification ? 'qualification-error' : undefined} />
        </FormField>
      </div>

      <FormField label="Job position" name="jobId" error={errors.jobId} required>
        <select id="jobId" name="jobId" value={formData.jobId} onChange={handleChange}
          aria-invalid={!!errors.jobId} aria-describedby={errors.jobId ? 'jobId-error' : undefined}>
          <option value="">Select a position</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>{job.title}</option>
          ))}
        </select>
      </FormField>

      <FormField label={`Resume (PDF, max ${MAX_RESUME_SIZE_MB} MB)`} name="resume" error={errors.resume} required>
        <input id="resume" name="resume" type="file" accept="application/pdf,.pdf" key={fileInputKey} onChange={handleFileChange}
          aria-invalid={!!errors.resume} aria-describedby={errors.resume ? 'resume-error' : undefined} />
      </FormField>

      <FormField label="Cover letter (optional)" name="coverLetter">
        <textarea id="coverLetter" name="coverLetter" rows="5" value={formData.coverLetter} onChange={handleChange}></textarea>
      </FormField>

      <ConsentBox name="consent" checked={formData.consent} onChange={handleChange} error={errors.consent} />

      <button type="submit" className="btn btn-primary btn-block" disabled={jobs.length === 0}>
        Submit Application
      </button>
    </form>
  );
}

export default ApplicationForm;
