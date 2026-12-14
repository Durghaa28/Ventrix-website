// Small validation helpers used by all forms
import { MAX_RESUME_SIZE_MB } from '../config.js';

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

// Accepts Indian mobile numbers such as 9876543210, +91 98765 43210 or 098765-43210
export function isValidPhone(phone) {
  const cleaned = phone.replace(/[\s-]/g, '');
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

// Returns an error message for a bad resume file, or an empty string if it is fine
export function validateResume(file) {
  if (!file) {
    return 'Please upload your resume as a PDF.';
  }
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    return 'Only PDF files are allowed.';
  }
  if (file.size > MAX_RESUME_SIZE_MB * 1024 * 1024) {
    return `File is too large. Maximum size is ${MAX_RESUME_SIZE_MB} MB.`;
  }
  return '';
}

export function isValidUrl(url) {
  return /^https?:\/\/[^\s.]+\.[^\s]{2,}$/.test(url.trim());
}
