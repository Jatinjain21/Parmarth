import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Change if your backend runs elsewhere
});

export const registerUser = (userData) => API.post('/register', userData);