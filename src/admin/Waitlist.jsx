import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import { getData, deleteData } from '../utils/storage.js';
import { formatDate } from '../utils/format.js';
import { downloadCsv } from '../utils/csv.js';

// Admin page for waitlist sign-ups
function Waitlist() {
  const [entries, setEntries] = useState(() => getData('waitlist'));
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  const searchText = search.toLowerCase().trim();
  const filtered = entries.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText) ||
      item.email.toLowerCase().includes(searchText) ||
      (item.interest || '').toLowerCase().includes(searchText)
  );

  function handleDelete(id) {
    if (window.confirm('Remove this waitlist entry?')) {
      setEntries(deleteData('waitlist', id));
      setSelected(null);
    }
  }

  function handleExport() {
    downloadCsv('ventrix-waitlist.csv', filtered, [
      { label: 'Name', get: (row) => row.name },
      { label: 'Email', get: (row) => row.email },
      { label: 'Interested in', get: (row) => row.interest },
      { label: 'Consent given', get: (row) => (row.consentGiven ? 'Yes' : 'No') },
      { label: 'Submitted', get: (row) => formatDate(row.submittedAt) },
    ]);
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Waitlist</h1>
        <div className="row-actions">
          <span className="count-pill">{filtered.length} of {entries.length}</span>
          <button className="btn btn-outline btn-sm" onClick={handleExport} disabled={filtered.length === 0}>Export CSV</button>
        </div>
      </div>

      <div className="toolbar">
        <label htmlFor="wait-search" className="sr-only">Search waitlist</label>
        <input id="wait-search" type="search" placeholder="Search by name, email or interest..." value={search}
          onChange={(e) => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No waitlist entries found.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Interested in</th><th>Consent</th><th>Submitted</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong>{item.isSample && <span className="badge badge-sample">Sample</span>}<br /><small>{item.email}</small></td>
                  <td>{item.interest || 'Not specified'}</td>
                  <td>{item.consentGiven ? 'Yes' : 'No'}</td>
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
        <Modal title="Waitlist entry" onClose={() => setSelected(null)}>
          <dl className="detail-list">
            <dt>Name</dt><dd>{selected.name}</dd>
            <dt>Email</dt><dd>{selected.email}</dd>
            <dt>Interested in</dt><dd>{selected.interest || 'Not specified'}</dd>
            <dt>Consent</dt><dd>{selected.consentGiven ? 'Given' : 'Not given'}</dd>
            <dt>Consent wording</dt><dd>{selected.consentText || 'Not recorded'}</dd>
            <dt>Submitted</dt><dd>{formatDate(selected.submittedAt)}</dd>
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

export default Waitlist;
