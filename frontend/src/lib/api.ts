// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const API_ENDPOINTS = {
  generate: `${API_BASE_URL}/api/generate`,
  save: `${API_BASE_URL}/api/save`,
  load: (id: string) => `${API_BASE_URL}/api/load/${id}`,
  routines: `${API_BASE_URL}/api/routines`,
  delete: (id: string) => `${API_BASE_URL}/api/delete/${id}`,
  health: `${API_BASE_URL}/api/health`,
};
