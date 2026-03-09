import axios from 'axios';

/**
 * Axios instance configured to communicate with the Quarkus backend.
 *
 * The baseURL uses Vite's environment variable system:
 * - Development: defaults to http://localhost:8080/api
 * - Docker: set via VITE_API_URL build arg in Dockerfile
 *
 * Vite replaces import.meta.env.VITE_* at BUILD TIME,
 * so the value is baked into the final JS bundle.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── PRODUCTS ────────────────────────────────────────────
export const productService = {
  getAll:    ()           => api.get('/products'),
  getById:   (id)         => api.get(`/products/${id}`),
  create:    (data)       => api.post('/products', data),
  update:    (id, data)   => api.put(`/products/${id}`, data),
  delete:    (id)         => api.delete(`/products/${id}`),
};

// ─── RAW MATERIALS ───────────────────────────────────────
export const rawMaterialService = {
  getAll:    ()           => api.get('/raw-materials'),
  getById:   (id)         => api.get(`/raw-materials/${id}`),
  create:    (data)       => api.post('/raw-materials', data),
  update:    (id, data)   => api.put(`/raw-materials/${id}`, data),
  delete:    (id)         => api.delete(`/raw-materials/${id}`),
};

// ─── PRODUCT MATERIALS (associations) ────────────────────
export const productMaterialService = {
  getByProduct:    (productId)             => api.get(`/products/${productId}/materials`),
  addMaterial:     (productId, data)       => api.post(`/products/${productId}/materials`, data),
  updateQuantity:  (productId, materialId, data) => api.put(`/products/${productId}/materials/${materialId}`, data),
  removeMaterial:  (productId, materialId) => api.delete(`/products/${productId}/materials/${materialId}`),
};

// ─── PRODUCTION SUGGESTIONS ──────────────────────────────
export const suggestionService = {
  getSuggestions: () => api.get('/production-suggestions'),
};

export default api;
