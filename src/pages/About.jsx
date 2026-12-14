import { useEffect } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import Icon from '../components/Icon.jsx';
import { values, techStack } from '../data/content.js';
import { setPageMeta } from '../utils/seo.js';
import { COMPANY } from '../config.js';
import { getSiteContent } from '../utils/storage.js';
import '../styles/home.css';

function About() {
  const siteContent = getSiteContent();
  useEffect(() => {
    setPageMeta(
      'About Ventrix Technologies | Hyderabad, India',
      'Learn about Ventrix Technologies, a Hyderabad-based software company building AI-focused digital products.'
    );
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="About Ventrix Technologies"
        subtitle="A next-generation software company building digital products for startups and businesses."
      />

      <section className="section">
        <div className="container about-grid">
          <div>
            <SectionHeading align="left" title="Who we are" />
            <p className="intro-text">
              Ventrix Technologies is a software company based in {siteContent.location.split(',')[0]}, India, established
              in {COMPANY.founded}. We build digital products and business solutions, from AI-powered platforms to
              SaaS systems, web and mobile applications.
            </p>
            <p className="intro-text">
              Our teams combine startup speed with careful engineering, so ideas can become reliable products that
              businesses can grow with.
            </p>
          </div>

          <div className="mission-stack">
            <div className="glass-card">
              <span className="badge badge-sample">Sample content - editable</span>
              <h3>Our mission</h3>
              <p>To help businesses turn ideas into dependable, AI-powered digital products.</p>
            </div>
            <div className="glass-card">
              <span className="badge badge-sample">Sample content - editable</span>
              <h3>Our vision</h3>
              <p>To be a trusted technology partner for companies building the next generation of digital services.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Technology & Innovation"
            title="What we work with"
            subtitle="Modern tools and frameworks, chosen for each project."
          />
          <ul className="tech-list" aria-label="Technologies">
            {techStack.map((tech) => (
              <li key={tech} className="tech-chip">{tech}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Our Values" title="How we work" />
          <div className="card-grid card-grid-4">
            {values.map((value) => (
              <div className="feature-card" key={value.id}>
                <span className="icon-box"><Icon name={value.icon} /></span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's work together"
        text="Talk to the Ventrix team about your next digital project."
        buttonLabel="Contact Us"
        buttonLink="/contact"
      />
    </>
  );
}

export default About;
