// src/services/api.js
const API_URL = "http://localhost:3000/api/users";

export default {
  async login(data) {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const res = await response.json();
    if (!response.ok) throw new Error(res.error || "Login failed");

    // ✅ make sure we return user and message
    return { user: res.user, message: res.message };
  },

  async register(data) {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const res = await response.json();
    if (!response.ok) throw new Error(res.error || "Registration failed");

    return res;
  },
};
