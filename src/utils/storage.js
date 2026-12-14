// localStorage helper functions.
// Data is saved as JSON text: JSON.stringify() to save, JSON.parse() to read.
// NOTE: localStorage is browser-only storage, not a real database (see README).

import { productsData } from '../data/products.js';
import { jobsData } from '../data/jobs.js';
import { sampleApplications, sampleEnquiries, sampleWaitlist } from '../data/sampleData.js';
import { ADMIN_SESSION_HOURS } from '../config.js';
import { defaultSiteContent } from '../data/siteContent.js';

const PREFIX = 'ventrix_';
const ADMIN_SESSION_KEY = 'ventrix_admin_session';

// Starting data for each storage name
const defaultData = {
  applications: sampleApplications,
  enquiries: sampleEnquiries,
  jobs: jobsData,
  portfolio: productsData,
  waitlist: sampleWaitlist,
};

// Save a list under a name (for example "jobs"). Returns true if it worked.
export function saveData(name, data) {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Could not save data for', name, error);
    return false;
  }
}

// Read a list. On the first visit it saves and returns the sample data.
export function getData(name) {
  const fallback = defaultData[name] || [];
  try {
    const savedText = localStorage.getItem(PREFIX + name);
    if (savedText === null) {
      saveData(name, fallback);
      return fallback;
    }
    const parsed = JSON.parse(savedText);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) {
    console.error('Could not read data for', name, error);
    return fallback;
  }
}

// Add a new item at the top of the list. Returns the updated list, or null if saving failed.
export function addData(name, item) {
  const updatedList = [item, ...getData(name)];
  return saveData(name, updatedList) ? updatedList : null;
}

// Change fields of the item with the given id. Returns the updated list.
export function updateData(name, id, changes) {
  const updatedList = getData(name).map((item) =>
    item.id === id ? { ...item, ...changes } : item
  );
  saveData(name, updatedList);
  return updatedList;
}

// Remove the item with the given id. Returns the updated list.
export function deleteData(name, id) {
  const updatedList = getData(name).filter((item) => item.id !== id);
  saveData(name, updatedList);
  return updatedList;
}

// Put all demo data back to its starting state
export function resetDemoData() {
  Object.keys(defaultData).forEach((name) => saveData(name, defaultData[name]));
}

// Simple unique id for new records
export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// Demo admin session: stores only the login time, never the password.
// The session expires after ADMIN_SESSION_HOURS. This is NOT real security.
export function isAdminLoggedIn() {
  try {
    const session = JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || 'null');
    if (!session || !session.loggedInAt) {
      return false;
    }
    const hoursOld = (Date.now() - session.loggedInAt) / (1000 * 60 * 60);
    if (hoursOld > ADMIN_SESSION_HOURS) {
      setAdminLoggedIn(false);
      return false;
    }
    return true;
  } catch (error) {
    return false;
  }
}

export function setAdminLoggedIn(loggedIn) {
  try {
    if (loggedIn) {
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({ loggedInAt: Date.now() }));
    } else {
      localStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch (error) {
    console.error('Could not update admin session', error);
  }
}

// Editable website text. Stored as one object (not a list) under the key "site_content".
export function getSiteContent() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFIX + 'site_content') || 'null');
    return { ...defaultSiteContent, ...(saved || {}) };
  } catch (error) {
    return { ...defaultSiteContent };
  }
}

export function saveSiteContent(content) {
  return saveData('site_content', content);
}
