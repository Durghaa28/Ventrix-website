import { useEffect } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Icon from '../components/Icon.jsx';
import { COMPANY, getWhatsAppLink } from '../config.js';
import { getSiteContent } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import '../styles/home.css';

function Contact() {
  const siteContent = getSiteContent(); 
  useEffect(() => {
    setPageMeta(
      'Contact Ventrix Technologies | Start Your Project',
      'Contact Ventrix Technologies by enquiry form, email or WhatsApp. Based in Hyderabad, India.'
    );
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your project"
        subtitle="Send us an enquiry, email us or start a WhatsApp chat."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-cards">
            <div className="glass-card contact-item">
              <span className="icon-box"><Icon name="mail" /></span>
              <div>
                <h3>Email</h3>
                <a href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</a>
              </div>
            </div>
            <div className="glass-card contact-item">
              <span className="icon-box"><Icon name="message" /></span>
              <div>
                <h3>WhatsApp</h3>
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay} - Chat now</a>
              </div>
            </div>
            <div className="glass-card contact-item">
              <span className="icon-box"><Icon name="pin" /></span>
              <div>
                <h3>Location</h3>
                <p>{siteContent.location}</p>
              </div>
            </div>
            <div className="glass-card contact-item">
              <span className="icon-box"><Icon name="clock" /></span>
              <div>
                <h3>Response time</h3>
                <p>The live website states replies within 24 business hours.</p>
              </div>
            </div>
          </div>

          <ContactForm title="Send an enquiry" subtitle="Fields marked * are required." />
        </div>
      </section>
    </>
  );
}

export default Contact;
