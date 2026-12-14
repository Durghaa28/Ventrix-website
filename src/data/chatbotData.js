import { getWhatsAppLink } from '../config.js';
import { getSiteContent } from '../utils/storage.js';

export const welcomeMessage =
  "Hi! I'm the Ventrix assistant. Ask me about the company, our products, careers or how to contact us.";

export const consentQuestion =
  'If you would like us to contact you, I can collect your details. Do you agree that Ventrix may store your name, email and enquiry and contact you about it? Your details are saved only in this browser demo.';

export const quickQuestions = [
  'About Ventrix',
  'MyServiceHub',
  'VentrixCarros',
  'VentrixHire AI',
  'Ventrix WhatsApp AI',
  'Careers',
  'Contact',
  'Send an enquiry',
];

export const contactLinks = [
  { label: 'Contact page', to: '/contact' },
  { label: 'WhatsApp us', href: getWhatsAppLink() },
];

const productLink = (id, label) => ({ label, to: `/products/${id}` });

const replyRules = [
  {
    keywords: ['myservicehub', 'service hub'],
    text: 'MyServiceHub is our flagship all-in-one business operations platform. It combines real-time service tracking, AI-powered client communication, analytics and reporting, and multi-team collaboration.',
    links: [productLink('myservicehub', 'View MyServiceHub')],
  },
  {
    keywords: ['carros', 'vehicle', 'automotive'],
    text: 'VentrixCarros is a Ventrix product. Its official description and features are still pending approval, so please contact our team for the latest details.',
    links: [productLink('ventrixcarros', 'View VentrixCarros'), ...contactLinks],
  },
  {
    keywords: ['ventrixhire', 'ventrix hire', 'hire ai', 'recruitment platform'],
    text: 'VentrixHire AI is a Ventrix AI product. Its official description and features are still pending approval, so please contact our team for the latest details.',
    links: [productLink('ventrixhire-ai', 'View VentrixHire AI'), ...contactLinks],
  },
  {
    keywords: ['whatsapp ai', 'ventrix whatsapp', 'whatsapp automation'],
    text: 'Ventrix WhatsApp AI is a Ventrix AI messaging product. Its official description and features are still pending approval, so please contact our team for the latest details.',
    links: [productLink('ventrix-whatsapp-ai', 'View WhatsApp AI'), ...contactLinks],
  },
  {
    keywords: ['career', 'job', 'apply', 'vacancy', 'opening', 'intern', 'resume'],
    text: 'Current openings include Full Stack Developer, UI/UX Designer, Flutter Developer and AI Engineer, based in Hyderabad or remote. You can apply with a PDF resume (up to 2 MB) on the Careers page.',
    links: [{ label: 'Open positions', to: '/careers' }],
  },
  {
    keywords: ['contact', 'phone', 'email', 'reach', 'address', 'location', 'where'],
    text: () => {
      const content = getSiteContent();
      return `Email: ${content.contactEmail}\nWhatsApp / Phone: +91 73961 49431\nLocation: ${content.location}\nWe reply within 24 business hours.`;
    },
    links: contactLinks,
  },
  {
    keywords: ['product', 'portfolio'],
    text: 'Our products are MyServiceHub, VentrixCarros, VentrixHire AI and Ventrix WhatsApp AI. Ask me about any of them by name.',
    links: [{ label: 'All products', to: '/products' }],
  },
  {
    keywords: ['service', 'offer', 'what do you do', 'capabilit'],
    text: 'We work on web development, mobile apps, UI/UX design, AI solutions, cloud engineering, SaaS platforms, enterprise software and automation systems. Tell us about your project and our team will advise you.',
    links: contactLinks,
  },
  {
    keywords: ['about', 'ventrix', 'company', 'who are you'],
    text: 'Ventrix Technologies is a software company based in Hyderabad, India, established in 2024. We build AI-focused digital products and business solutions.',
    links: [{ label: 'About us', to: '/about' }],
  },
  {
    keywords: ['thank', 'thanks'],
    text: "You're welcome! Let me know if you need anything else.",
    links: [],
  },
];

export const fallbackReply = {
  text: "Sorry, I don't have an answer for that yet. You can ask about Ventrix, our products or careers, or talk to a person directly.",
  links: [...contactLinks],
};

export function getBotReply(message) {
  const text = message.toLowerCase().trim();
  const words = text.split(/[^a-z]+/);
  if (words.includes('hi') || words.includes('hello') || words.includes('hey')) {
    return {
      text: 'Hello! How can I help you today? You can ask about Ventrix, our products, careers or contact details.',
      links: [],
    };
  }

  const rule = replyRules.find((item) => item.keywords.some((keyword) => text.includes(keyword)));
  if (!rule) {
    return fallbackReply;
  }
  const replyText = typeof rule.text === 'function' ? rule.text() : rule.text;
  return { text: replyText, links: rule.links };
}
