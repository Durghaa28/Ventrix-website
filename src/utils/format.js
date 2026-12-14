// Formatting helpers

export function formatDate(isoString) {
  const date = new Date(isoString);
  if (isNaN(date.getTime())) {
    return '-';
  }
  return date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

export function formatFileSize(bytes) {
  if (!bytes) {
    return '';
  }
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
