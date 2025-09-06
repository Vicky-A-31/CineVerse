import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post("/auth/login", credentials),
  register: (userData) => api.post("/auth/register", userData),
  verifyToken: () => api.get("/auth/verify"),
  updateProfile: (userData) => api.put("/auth/profile", userData),
  changePassword: (passwordData) => api.put("/auth/password", passwordData),
};

// Movie API
export const movieAPI = {
  getMovies: (params = {}) => api.get("/movies", { params }),
  getMovieById: (id) => api.get(`/movies/${id}`),
  getMoviesByCategory: (category) => api.get(`/movies/category/${category}`),
  searchMovies: (query) =>
    api.get(`/movies/search?q=${encodeURIComponent(query)}`),
  getFeaturedMovies: () => api.get("/movies/featured"),
  getCategories: () => api.get("/movies/categories"),
  getWatchHistory: () => api.get("/movies/watch-history"),
  addToWatchHistory: (movieId) =>
    api.post("/movies/watch-history", { movieId }),
  getFavorites: () => api.get("/movies/favorites"),
  toggleFavorite: (movieId) => api.post("/movies/favorites", { movieId }),
  getStreamUrl: (movieId) => api.get(`/movies/${movieId}/stream`),
};

// Upload API
export const uploadAPI = {
  uploadMovie: (formData) =>
    api.post("/upload/movie", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  uploadThumbnail: (formData) =>
    api.post("/upload/thumbnail", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

export default api;
