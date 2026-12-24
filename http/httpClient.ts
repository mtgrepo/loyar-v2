import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://uat.api.loyar.com.mm";
const axiosInstance = axios.create({
  baseURL: baseURL, //  Set your API base URL
  timeout: 90000, // Optional: request timeout
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Optional: Add interceptors for request/response
axiosInstance.interceptors.request.use(
  (config) => {
    const apiKey = process.env.NEXT_API_KEY;
    if (!apiKey) {
      return Promise.reject(new Error('NEXT_API_KEY is not configured'));
    }
    config.headers['X-API-KEY'] = apiKey;

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global error handling
    // console.error('API error:', error.response || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance