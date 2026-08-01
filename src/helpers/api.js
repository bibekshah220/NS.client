/**
 * Centralized API client.
 * Wraps fetch with base URL, default headers, credentials, and error handling.
 */

const BASE_URL = import.meta.env.VITE_SERVER_URL;

const apiClient = async (endpoint, options = {}) => {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
    ...options,
  };

  // Don't override headers if the caller set custom ones.
  if (options.headers) {
    config.headers = { ...config.headers, ...options.headers };
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  const data = await response.json();

  return data;
};

/**
 * Convenience methods.
 */
export const api = {
  get: (endpoint) => apiClient(endpoint),

  post: (endpoint, body) =>
    apiClient(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  put: (endpoint, body) =>
    apiClient(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  delete: (endpoint) =>
    apiClient(endpoint, {
      method: 'DELETE',
    }),
};

export default api;
