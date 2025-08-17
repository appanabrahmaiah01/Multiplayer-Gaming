// src/utils/auth.js

// Store the token in localStorage
export const setToken = (token) => {
  localStorage.setItem('token', token);
};

// Get the token from localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Remove the token (for logout)
export const removeToken = () => {
  localStorage.removeItem('token');
};

// Check if a token exists
export const isAuthenticated = () => {
  return !!getToken();
};
