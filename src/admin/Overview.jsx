import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getData, resetDemoData } from '../utils/storage.js';
import { formatDate } from '../utils/format.js';
import { countBy } from '../utils/analytics.js';

// Reads everything from localStorage into one object
function loadAll() {
  return {
    applications: getData('applications'),
    enquiries: getData('enquiries'),
    jobs: getData('jobs'),
    portfolio: getData('portfolio'),
    waitlist: getData('waitlist'),
  };
}

// Simple horizontal bars (widths are percentages of the largest count)
function BarList({ items, emptyText }) {
  if (items.length === 0) {
    return <p className="empty-state">{emptyText}</p>;
  }
  const largest = items[0].count;
  return (
    <ul className="bar-list">
      {items.map((item) => (
        <li key={item.label}>
          <div className="bar-label"><span>{item.label}</span><strong>{item.count}</strong></div>
          <div className="bar-track" aria-hidden="true">
            <span style={{ width: `${Math.round((item.count / largest) * 100)}%` }}></span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Overview() {
  const [data, setData] = useState(loadAll);

  function handleReset() {
    if (window.confirm('Reset all demo data (applications, enquiries, jobs, portfolio, waitlist) to the starting sample data?')) {
      resetDemoData();
      setData(loadAll());
    }
  }

  const activeJobs = data.jobs.filter((job) => job.status === 'Open').length;
  const newEnquiries = data.enquiries.filter((item) => (item.status || 'New') === 'New').length;
  const stats = [
    { id: 'a', label: 'Applications', value: data.applications.length },
    { id: 'e', label: 'Enquiries', value: data.enquiries.length },
    { id: 'n', label: 'New enquiries', value: newEnquiries },
    { id: 'j', label: 'Active job openings', value: activeJobs },
    { id: 'p', label: 'Portfolio projects', value: data.portfolio.length },
    { id: 'w', label: 'Waitlist sign-ups', value: data.waitlist.length },
  ];

  const enquiriesBySource = countBy(data.enquiries, (item) => item.source || 'Contact form');
  const enquiriesByInterest = countBy(data.enquiries, (item) => item.interest || 'General');
  const applicationsByJob = countBy(data.applications, (item) => item.jobTitle);

  return (
    <div>
      <div className="admin-title-row">
        <h1>Overview</h1>
        <button className="btn btn-outline btn-sm" onClick={handleReset}>Reset demo data</button>
      </div>

      <div className="stat-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.id}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>

      <div className="overview-grid">
        <section className="panel">
          <div className="panel-head">
            <h2>Recent applications</h2>
            <Link to="/admin/dashboard/applications">View all</Link>
          </div>
          {data.applications.length === 0 ? (
            <p className="empty-state">No applications yet.</p>
          ) : (
            <ul className="recent-list">
              {data.applications.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <strong>{item.fullName}</strong>
                  <span>{item.jobTitle}</span>
                  <small>{formatDate(item.submittedAt)}</small>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="panel">
          <div className="panel-head">
            <h2>Recent enquiries</h2>
            <Link to="/admin/dashboard/enquiries">View all</Link>
          </div>
          {data.enquiries.length === 0 ? (
            <p className="empty-state">No enquiries yet.</p>
          ) : (
            <ul className="recent-list">
              {data.enquiries.slice(0, 4).map((item) => (
                <li key={item.id}>
                  <strong>{item.name}</strong>
                  <span>{item.interest || 'General enquiry'} · {item.source || 'Contact form'}</span>
                  <small>{formatDate(item.submittedAt)}</small>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <h2 className="analytics-title">Lead analytics</h2>
      <p className="analytics-note">Counts are calculated from the saved records in this browser. No visitor tracking is used.</p>
      <div className="overview-grid">
        <section className="panel">
          <h3>Enquiries by source</h3>
          <BarList items={enquiriesBySource} emptyText="No enquiries yet." />
        </section>
        <section className="panel">
          <h3>Enquiries by product or service interest</h3>
          <BarList items={enquiriesByInterest} emptyText="No enquiries yet." />
        </section>
        <section className="panel">
          <h3>Applications by position</h3>
          <BarList items={applicationsByJob} emptyText="No applications yet." />
        </section>
      </div>
    </div>
  );
}

export default Overview;
