// Central place for company details and demo settings.
// Change values here and they update everywhere in the website.

export const SITE_URL = 'https://ventrixtechnologies.com';

export const COMPANY = {
  name: 'Ventrix Technologies',
  email: 'ventrixtechnologies@gmail.com',
  phoneDisplay: '+91 73961 49431',
  location: 'Hyderabad, Telangana, India',
  founded: '2024',
  website: SITE_URL + '/',
  responseTime: 'within 24 business hours',
};

export const WHATSAPP_NUMBER = '917396149431';

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Ventrix Technologies, I'd like to know more about your services.";

export function getWhatsAppLink(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS = [];

export const ADMIN_DEMO = {
  email: 'admin@ventrix.demo',
  passwordHash: 'e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7',
};

export const ADMIN_SESSION_HOURS = 2;
export const MAX_RESUME_SIZE_MB = 2;
export const INTEREST_OPTIONS = [
  'MyServiceHub',
  'VentrixCarros',
  'VentrixHire AI',
  'Ventrix WhatsApp AI',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
  'AI Solutions',
  'Cloud Engineering',
  'SaaS Platforms',
  'Enterprise Software',
  'Automation Systems',
  'Other',
];

export const CONSENT_TEXT =
  'I agree that Ventrix Technologies may store my details and contact me about this request. I can ask for my data to be removed at any time.';
