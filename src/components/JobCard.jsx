import Icon from './Icon.jsx';
import '../styles/careers.css';

function JobCard({ job, onApply }) {
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h3>{job.title}</h3>
          <p className="job-meta">
            <span>{job.department}</span>
            <span>{job.type}</span>
            <span><Icon name="pin" size={14} /> {job.location}</span>
          </p>
        </div>
        <span className="badge">Open</span>
      </div>

      <p className="job-description">{job.description}</p>

      <dl className="job-details">
        <div>
          <dt>Experience</dt>
          <dd>{job.experience}</dd>
        </div>
        <div>
          <dt>Qualification</dt>
          <dd>{job.qualification}</dd>
        </div>
      </dl>

      <div className="tag-list" aria-label="Required skills">
        {job.skills.map((skill) => (
          <span className="tag" key={skill}>{skill}</span>
        ))}
      </div>

      <button className="btn btn-primary btn-sm" onClick={() => onApply(job.id)}>
        Apply Now
      </button>
    </article>
  );
}

export default JobCard;
