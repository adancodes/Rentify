// Base API URL:
// - In production (e.g., Vercel), set VITE_API_URL in your environment variables.
// - In local development, it falls back to "/api", which Vite proxies to http://localhost:5000.
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

// Helper function to send HTTP requests to the backend
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("rentify_token");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }

  return data;
}

// Authentication API calls
export function registerUser(userData) {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}

export function loginUser(credentials) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

// Product API calls
export function getProducts(category = "All") {
  const query =
    category && category !== "All"
      ? `?category=${encodeURIComponent(category)}`
      : "";
  return apiRequest(`/products${query}`);
}

export function getProductById(id) {
  return apiRequest(`/products/${id}`);
}

// Order API calls (protected routes)
export function createOrder(orderData) {
  return apiRequest("/orders", {
    method: "POST",
    body: JSON.stringify(orderData),
  });
}

export function getMyOrders() {
  return apiRequest("/orders/my-orders");
}
