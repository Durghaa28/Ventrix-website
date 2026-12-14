import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import StatusSelect from '../components/StatusSelect.jsx';
import { getData, deleteData, updateData } from '../utils/storage.js';
import { formatDate } from '../utils/format.js';
import { downloadCsv } from '../utils/csv.js';

const ENQUIRY_STATUSES = ['New', 'Contacted', 'Closed'];

function Enquiries() {
  const [enquiries, setEnquiries] = useState(() => getData('enquiries'));
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const searchText = search.toLowerCase().trim();
  const filtered = enquiries.filter(
    (item) =>
      (statusFilter === 'All' || (item.status || 'New') === statusFilter) &&
      (item.name.toLowerCase().includes(searchText) ||
        item.email.toLowerCase().includes(searchText) ||
        (item.company || '').toLowerCase().includes(searchText) ||
        (item.interest || '').toLowerCase().includes(searchText))
  );

  function handleDelete(id) {
    if (window.confirm('Delete this enquiry?')) {
      setEnquiries(deleteData('enquiries', id));
      setSelected(null);
    }
  }

  function handleStatusChange(id, status) {
    setEnquiries(updateData('enquiries', id, { status }));
    if (selected && selected.id === id) {
      setSelected({ ...selected, status });
    }
  }

  function handleExport() {
    downloadCsv('ventrix-enquiries.csv', filtered, [
      { label: 'Name', get: (row) => row.name },
      { label: 'Email', get: (row) => row.email },
      { label: 'Phone', get: (row) => row.phone },
      { label: 'Company', get: (row) => row.company },
      { label: 'Interest', get: (row) => row.interest },
      { label: 'Message', get: (row) => row.message },
      { label: 'Source', get: (row) => row.source || 'Contact form' },
      { label: 'Status', get: (row) => row.status || 'New' },
      { label: 'Consent given', get: (row) => (row.consentGiven ? 'Yes' : 'No') },
      { label: 'Submitted', get: (row) => formatDate(row.submittedAt) },
    ]);
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Enquiries</h1>
        <div className="row-actions">
          <span className="count-pill">{filtered.length} of {enquiries.length}</span>
          <button className="btn btn-outline btn-sm" onClick={handleExport} disabled={filtered.length === 0}>Export CSV</button>
        </div>
      </div>

      <div className="toolbar toolbar-row">
        <label htmlFor="enq-search" className="sr-only">Search enquiries</label>
        <input id="enq-search" type="search" placeholder="Search by name, email, company or interest..." value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <label htmlFor="enq-status-filter" className="sr-only">Filter by status</label>
        <select id="enq-status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {ENQUIRY_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No enquiries found.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th><th>Company</th><th>Interest</th><th>Source</th><th>Status</th><th>Submitted</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    {item.isSample && <span className="badge badge-sample">Sample</span>}
                    <br /><small>{item.email}</small>
                  </td>
                  <td>{item.company || '-'}</td>
                  <td>{item.interest || 'General'}</td>
                  <td>{item.source || 'Contact form'}</td>
                  <td>
                    <StatusSelect label={item.name} value={item.status || 'New'} options={ENQUIRY_STATUSES}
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
        <Modal title="Enquiry details" onClose={() => setSelected(null)}>
          <dl className="detail-list">
            <dt>Name</dt><dd>{selected.name}</dd>
            <dt>Email</dt><dd>{selected.email}</dd>
            <dt>Phone</dt><dd>{selected.phone || '-'}</dd>
            <dt>Company</dt><dd>{selected.company || '-'}</dd>
            <dt>Interest</dt><dd>{selected.interest || 'General'}</dd>
            <dt>Source</dt><dd>{selected.source || 'Contact form'}</dd>
            <dt>Status</dt>
            <dd>
              <StatusSelect label={selected.name} value={selected.status || 'New'} options={ENQUIRY_STATUSES}
                onChange={(status) => handleStatusChange(selected.id, status)} />
            </dd>
            <dt>Consent</dt><dd>{selected.consentGiven ? 'Given' : 'Not recorded'}</dd>
            <dt>Submitted</dt><dd>{formatDate(selected.submittedAt)}</dd>
            <dt>Message</dt><dd>{selected.message}</dd>
          </dl>
          <div className="modal-actions">
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(selected.id)}>Delete</button>
            <button className="btn btn-outline btn-sm" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Enquiries;
