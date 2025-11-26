// src/services/userService.js
import api from "./api";

export default {
  async login(data) {
    const response = await api.post("/users/login", data);
    return response.data; // expects { user, message }
  },

  async register(data) {
    const response = await api.post("/users/register", data);
    return response.data; // expects { user, message }
  }
};
