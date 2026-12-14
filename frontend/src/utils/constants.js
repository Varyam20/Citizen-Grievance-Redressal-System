// Base URL of the backend API, e.g. https://cgrs-backend.onrender.com/api
// Override it with VITE_API_URL in frontend/.env
export const API_URL =
  import.meta.env.VITE_API_URL || "https://cgrs-backend.onrender.com/api";

// Backend root (without /api); used for images stored on the backend itself
export const BACKEND_URL = API_URL.replace(/\/api\/?$/, "");

export const DEPARTMENTS = ["Roads", "Water", "Electricity", "Sanitation", "General"];

export const VALID_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "aol.com",
  "mail.com",
  "protonmail.com",
  "cgrs.in", // authority accounts
];

export const INVALID_EMAIL_MESSAGE =
  "Please use a valid email domain (gmail.com, yahoo.com, outlook.com, hotmail.com, aol.com, mail.com, or protonmail.com)";
