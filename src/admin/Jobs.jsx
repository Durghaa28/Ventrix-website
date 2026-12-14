import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import FormField from '../components/FormField.jsx';
import { getData, addData, updateData, deleteData, createId } from '../utils/storage.js';

const emptyJob = {
  title: '', department: '', type: 'Full-Time', location: '', experience: '',
  qualification: '', skills: '', description: '', status: 'Open',
};

function Jobs() {
  const [jobs, setJobs] = useState(() => getData('jobs'));
  const [editingJob, setEditingJob] = useState(null); // null = popup closed; {} = add; job = edit
  const [formData, setFormData] = useState(emptyJob);
  const [errors, setErrors] = useState({});

  function openAddForm() {
    setFormData(emptyJob);
    setErrors({});
    setEditingJob({});
  }

  function openEditForm(job) {
    // skills are stored as an array but edited as comma-separated text
    setFormData({ ...job, skills: job.skills.join(', ') });
    setErrors({});
    setEditingJob(job);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  function handleSave(event) {
    event.preventDefault();
    const newErrors = {};
    if (formData.title.trim() === '') newErrors.title = 'Job title is required.';
    if (formData.location.trim() === '') newErrors.location = 'Location is required.';
    if (formData.description.trim() === '') newErrors.description = 'Description is required.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const jobData = {
      title: formData.title.trim(),
      department: formData.department.trim(),
      type: formData.type.trim(),
      location: formData.location.trim(),
      experience: formData.experience.trim(),
      qualification: formData.qualification.trim(),
      skills: formData.skills.split(',').map((skill) => skill.trim()).filter((skill) => skill !== ''),
      description: formData.description.trim(),
      status: formData.status,
    };

    if (editingJob.id) {
      setJobs(updateData('jobs', editingJob.id, jobData));
    } else {
      const newJob = { id: createId(), postedOn: new Date().toISOString().slice(0, 10), ...jobData };
      setJobs(addData('jobs', newJob) || jobs);
    }
    setEditingJob(null);
  }

  function handleStatusChange(id, status) {
    setJobs(updateData('jobs', id, { status }));
  }

  function handleDelete(job) {
    if (window.confirm(`Delete the job "${job.title}"?`)) {
      setJobs(deleteData('jobs', job.id));
    }
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Jobs</h1>
        <button className="btn btn-primary btn-sm" onClick={openAddForm}>+ Add job</button>
      </div>

      {jobs.length === 0 ? (
        <p className="empty-state">No jobs yet. Click "Add job" to create one.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Title</th><th>Location</th><th>Experience</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td><strong>{job.title}</strong><br /><small>{job.department}</small></td>
                  <td>{job.location}</td>
                  <td>{job.experience}</td>
                  <td>
                    <label className="sr-only" htmlFor={`status-${job.id}`}>Status for {job.title}</label>
                    <select id={`status-${job.id}`} className="status-select" value={job.status}
                      onChange={(e) => handleStatusChange(job.id, e.target.value)}>
                      <option value="Open">Open</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEditForm(job)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(job)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editingJob && (
        <Modal title={editingJob.id ? 'Edit job' : 'Add job'} onClose={() => setEditingJob(null)}>
          <form onSubmit={handleSave} noValidate className="modal-form">
            <FormField label="Job title" name="title" error={errors.title} required>
              <input id="title" name="title" type="text" value={formData.title} onChange={handleChange} />
            </FormField>
            <div className="form-row">
              <FormField label="Department" name="department">
                <input id="department" name="department" type="text" value={formData.department} onChange={handleChange} />
              </FormField>
              <FormField label="Job type" name="type">
                <input id="type" name="type" type="text" value={formData.type} onChange={handleChange} />
              </FormField>
            </div>
            <div className="form-row">
              <FormField label="Location" name="location" error={errors.location} required>
                <input id="location" name="location" type="text" value={formData.location} onChange={handleChange} />
              </FormField>
              <FormField label="Experience" name="experience">
                <input id="experience" name="experience" type="text" value={formData.experience} onChange={handleChange} />
              </FormField>
            </div>
            <FormField label="Qualification" name="qualification">
              <input id="qualification" name="qualification" type="text" value={formData.qualification} onChange={handleChange} />
            </FormField>
            <FormField label="Skills (comma separated)" name="skills">
              <input id="skills" name="skills" type="text" value={formData.skills} onChange={handleChange} />
            </FormField>
            <FormField label="Description" name="description" error={errors.description} required>
              <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange}></textarea>
            </FormField>
            <FormField label="Status" name="status">
              <select id="status" name="status" value={formData.status} onChange={handleChange}>
                <option value="Open">Open</option>
                <option value="Closed">Closed</option>
              </select>
            </FormField>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingJob(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">Save job</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Jobs;
