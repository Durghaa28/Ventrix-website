import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { COMPANY, SOCIAL_LINKS, getWhatsAppLink } from '../config.js';
import { getSiteContent } from '../utils/storage.js';
import '../styles/footer.css';

function Footer() {
  const year = new Date().getFullYear();
  const siteContent = getSiteContent(); 

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Powering the Future of Digital Innovation. AI-focused software and digital solutions from Hyderabad, India.
          </p>
          <ul className="footer-contact">
            <li><Icon name="mail" size={16} /> <a href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</a></li>
            <li><Icon name="message" size={16} /> <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay}</a></li>
            <li><Icon name="pin" size={16} /> {siteContent.location}</li>
          </ul>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="footer-title">Explore</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Product links">
          <h2 className="footer-title">Products</h2>
          <ul>
            <li><Link to="/products/myservicehub">MyServiceHub</Link></li>
            <li><Link to="/products/ventrixcarros">VentrixCarros</Link></li>
            <li><Link to="/products/ventrixhire-ai">VentrixHire AI</Link></li>
            <li><Link to="/products/ventrix-whatsapp-ai">Ventrix WhatsApp AI</Link></li>
          </ul>
        </nav>

        {SOCIAL_LINKS.length > 0 && (
          <nav aria-label="Social media">
            <h2 className="footer-title">Follow us</h2>
            <ul>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer">{social.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <nav aria-label="Company links">
          <h2 className="footer-title">Company</h2>
          <ul>
            <li><Link to="/careers">Open Positions</Link></li>
            <li><Link to="/contact">Send an Enquiry</Link></li>
            <li><Link to="/privacy">Privacy Notice</Link></li>
            <li><Link to="/admin">Admin Demo</Link></li>
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {year} Ventrix Technologies. Frontend prototype built for an internship assignment.</p>
        <p>
          Reference: <a href={COMPANY.website} target="_blank" rel="noopener noreferrer">ventrixtechnologies.com</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
