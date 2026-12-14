import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import StatusSelect from '../components/StatusSelect.jsx';
import { getData, deleteData, updateData } from '../utils/storage.js';
import { formatDate, formatFileSize } from '../utils/format.js';
import { downloadCsv } from '../utils/csv.js';

const APPLICATION_STATUSES = ['New', 'Shortlisted', 'Rejected'];

function Applications() {
  const [applications, setApplications] = useState(() => getData('applications'));
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null); // application shown in the details popup

  // Filter by text (name, email, job) and by status
  const searchText = search.toLowerCase().trim();
  const filtered = applications.filter(
    (item) =>
      (statusFilter === 'All' || (item.status || 'New') === statusFilter) &&
      (item.fullName.toLowerCase().includes(searchText) ||
        item.email.toLowerCase().includes(searchText) ||
        item.jobTitle.toLowerCase().includes(searchText))
  );

  function handleDelete(id) {
    if (window.confirm('Delete this application record?')) {
      setApplications(deleteData('applications', id));
      setSelected(null);
    }
  }

  function handleStatusChange(id, status) {
    setApplications(updateData('applications', id, { status }));
    if (selected && selected.id === id) {
      setSelected({ ...selected, status });
    }
  }

  function handleExport() {
    downloadCsv('ventrix-applications.csv', filtered, [
      { label: 'Name', get: (row) => row.fullName },
      { label: 'Email', get: (row) => row.email },
      { label: 'Phone', get: (row) => row.phone },
      { label: 'Qualification', get: (row) => row.qualification },
      { label: 'Position', get: (row) => row.jobTitle },
      { label: 'Resume file name', get: (row) => row.resumeName },
      { label: 'Status', get: (row) => row.status || 'New' },
      { label: 'Consent given', get: (row) => (row.consentGiven ? 'Yes' : 'No') },
      { label: 'Submitted', get: (row) => formatDate(row.submittedAt) },
    ]);
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Applications</h1>
        <div className="row-actions">
          <span className="count-pill">{filtered.length} of {applications.length}</span>
          <button className="btn btn-outline btn-sm" onClick={handleExport} disabled={filtered.length === 0}>Export CSV</button>
        </div>
      </div>

      <div className="toolbar toolbar-row">
        <label htmlFor="app-search" className="sr-only">Search applications</label>
        <input id="app-search" type="search" placeholder="Search by name, email or job..." value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <label htmlFor="app-status-filter" className="sr-only">Filter by status</label>
        <select id="app-status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {APPLICATION_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No applications found.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Candidate</th><th>Position</th><th>Resume file</th><th>Status</th><th>Submitted</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.fullName}</strong>
                    {item.isSample && <span className="badge badge-sample">Sample</span>}
                    <br /><small>{item.email}</small>
                  </td>
                  <td>{item.jobTitle}</td>
                  <td>{item.resumeName}</td>
                  <td>
                    <StatusSelect label={item.fullName} value={item.status || 'New'} options={APPLICATION_STATUSES}
                      onChange={(status) => handleStatusChange(item.id, status)} />
                  </td>
                  <td>{formatDate(item.submittedAt)}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => setSelected(item)}>View</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <Modal title="Application details" onClose={() => setSelected(null)}>
          <dl className="detail-list">
            <dt>Name</dt><dd>{selected.fullName}</dd>
            <dt>Email</dt><dd>{selected.email}</dd>
            <dt>Phone</dt><dd>{selected.phone}</dd>
            <dt>Qualification</dt><dd>{selected.qualification}</dd>
            <dt>Position</dt><dd>{selected.jobTitle}</dd>
            <dt>Resume</dt><dd>{selected.resumeName} {selected.resumeSize ? `(${formatFileSize(selected.resumeSize)})` : ''}</dd>
            <dt>Status</dt>
            <dd>
              <StatusSelect label={selected.fullName} value={selected.status || 'New'} options={APPLICATION_STATUSES}
                onChange={(status) => handleStatusChange(selected.id, status)} />
            </dd>
            <dt>Submitted</dt><dd>{formatDate(selected.submittedAt)}</dd>
            <dt>Cover letter</dt><dd>{selected.coverLetter || 'Not provided'}</dd>
            <dt>Consent</dt><dd>{selected.consentGiven ? 'Given' : 'Not recorded'}</dd>
          </dl>
          <p className="modal-note">
            Only the resume file name is stored in this demo. Secure resume download needs backend file storage (pending backend integration).
          </p>
          <div className="modal-actions">
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(selected.id)}>Delete</button>
            <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Applications;
