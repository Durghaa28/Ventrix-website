import Icon from './Icon.jsx';
import { getWhatsAppLink, WHATSAPP_DEFAULT_MESSAGE } from '../config.js';
import '../styles/floating.css';

function WhatsAppButton({ message = WHATSAPP_DEFAULT_MESSAGE }) {
  return (
    <a
      className="whatsapp-btn"
      href={getWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ventrix on WhatsApp"
    >
      <Icon name="message" size={24} />
      <span className="whatsapp-label">WhatsApp</span>
    </a>
  );
}

export default WhatsAppButton;
