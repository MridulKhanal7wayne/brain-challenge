
import axios from "axios";

export const API_URL = "https://brain-challenge-n9rt.onrender.com/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
