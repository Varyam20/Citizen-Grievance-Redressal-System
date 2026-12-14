import { BACKEND_URL, VALID_EMAIL_DOMAINS } from "./constants";

export const isValidEmail = (email) => {
  const domain = email.split("@")[1];
  return VALID_EMAIL_DOMAINS.includes(domain?.toLowerCase());
};

// Header for authenticated API requests
export const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

// Photos are full Cloudinary URLs; older complaints store "uploads/..." paths on the backend
export const getImageUrl = (photo) =>
  photo.startsWith("http")
    ? photo
    : `${BACKEND_URL}/${photo.replace(/\\/g, "/")}`;

const STATUS_COLORS = {
  Resolved: "text-green-600",
  "In Progress": "text-yellow-600",
  "On Hold": "text-orange-600",
  Rejected: "text-red-600",
  Reopened: "text-purple-600",
};

export const getStatusColor = (status) => STATUS_COLORS[status] || "text-gray-700";
