import { useEffect, useRef, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import JobCard from '../components/JobCard.jsx';
import ApplicationForm from '../components/ApplicationForm.jsx';
import { getData } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import '../styles/careers.css';

function Careers() {
  const [jobs] = useState(() => getData('jobs').filter((job) => job.status === 'Open'));
  const [selectedJobId, setSelectedJobId] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    setPageMeta(
      'Careers | Ventrix Technologies',
      'See current job openings at Ventrix Technologies and apply online.'
    );
  }, []);

  function handleApply(jobId) {
    setSelectedJobId(jobId);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Build your future with Ventrix"
        subtitle="We are assembling a team of builders, creators and problem solvers. Explore our open positions."
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Join the Mission"
            title="Current openings"
            subtitle="Openings shown here are sample data for this prototype. They can be managed from the admin dashboard."
          />

          {jobs.length === 0 ? (
            <p className="empty-state">There are no open positions right now. Please check back soon.</p>
          ) : (
            <div className="card-grid card-grid-2">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} onApply={handleApply} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt" id="apply" ref={formRef}>
        <div className="container apply-grid">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Apply Now"
              title="Send your application"
              subtitle="Fill in the form and attach your resume as a PDF."
            />
            <ul className="apply-notes">
              <li>PDF resumes only, up to 2 MB.</li>
            </ul>
          </div>
          <ApplicationForm jobs={jobs} selectedJobId={selectedJobId} />
        </div>
      </section>
    </>
  );
}

export default Careers;
