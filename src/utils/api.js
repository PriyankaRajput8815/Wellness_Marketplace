// src/utils/api.js → now a localStorage helper
export const getItem = (key) => {
  return JSON.parse(localStorage.getItem(key)) || null;
};

export const setItem = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const removeItem = (key) => {
  localStorage.removeItem(key);
};

// Example: mock login
export const login = (email, role) => {
  // just save role to localStorage
  localStorage.setItem("role", role);
  localStorage.setItem("user", JSON.stringify({ email, role, name: email.split("@")[0] }));
  return { success: true };
};
