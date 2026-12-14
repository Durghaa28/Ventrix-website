import { useEffect } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { COMPANY } from '../config.js';
import { getSiteContent } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';

// Plain-language privacy notice for this prototype (describes what the demo actually does)
function Privacy() {
  const siteContent = getSiteContent();
  useEffect(() => {
    setPageMeta('Privacy Notice | Ventrix Technologies', 'How Ventrix Technologies handles enquiry, application and waitlist details on this website prototype.');
  }, []);

  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy notice" subtitle="How we handle the details you send us through this website." />
      <section className="section">
        <div className="container legal-text">
          <h2>What we collect</h2>
          <p>When you send an enquiry, apply for a job, join the waitlist or chat with our assistant, we collect the details you type in: for example your name, email, phone number, company, interest and message. Resume files are checked for type and size, and only the file name is recorded.</p>

          <h2>Your consent</h2>
          <p>We only save your details after you tick the consent box or agree in the chat. You can withdraw consent at any time by emailing {siteContent.contactEmail}.</p>

          <h2>Where your details are stored</h2>
          <p>This website is a prototype. In its current form, details are stored only in the browser of the person who submitted them (localStorage). They are not sent to a company server, database or email inbox. A production version would store them on secure servers, with access limited to authorised staff.</p>

          <h2>How we use your details</h2>
          <p>To reply to your enquiry, process your job application, or tell you when access to a new product opens. We do not sell personal details or use them for advertising.</p>

          <h2>Contact</h2>
          <p>For questions about your data, email <a href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</a>.</p>
          <p className="legal-note">This notice is a draft for the prototype and must be reviewed by Ventrix before the website goes live.</p>
        </div>
      </section>
    </>
  );
}

export default Privacy;
