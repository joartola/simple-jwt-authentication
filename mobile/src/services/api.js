import axios from 'axios';

// Change this to your computer's IP address when testing on physical device
// To find your IP: Run 'ipconfig getifaddr en0' (Mac) or 'ipconfig' (Windows)
const API_URL = 'http://localhost:5001/api';

// For testing on physical device, use your computer's IP:
// const API_URL = 'http://192.168.1.XXX:5001/api';

export const register = async (username, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      username,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Registration failed');
  }
};

export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
};

export const verifyToken = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.user;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Token verification failed');
  }
};

export const getProtectedData = async (token) => {
  try {
    const response = await axios.get(`${API_URL}/protected/dashboard`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch protected data');
  }
};
