// Sets the page title, meta description, canonical URL and social (Open Graph / Twitter) tags.
// Called from each page inside useEffect so every route gets its own metadata.
import { SITE_URL } from '../config.js';

function setMetaTag(attribute, key, value) {
  let tag = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

export function setPageMeta(title, description) {
  const path = window.location.pathname;
  const pageUrl = SITE_URL + path;
  const isAdminPage = path.startsWith('/admin');

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', isAdminPage ? 'noindex, nofollow' : 'index, follow');

  // Open Graph (Facebook, LinkedIn, WhatsApp previews)
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', pageUrl);
  setMetaTag('property', 'og:image', SITE_URL + '/og-image.png');

  // Twitter / X card
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', SITE_URL + '/og-image.png');

  // Canonical link tells search engines the preferred URL for this page
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', pageUrl);
}
