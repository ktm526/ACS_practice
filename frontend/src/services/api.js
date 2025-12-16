const API_BASE = '/api';

// Generic fetch wrapper
async function fetchAPI(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// ========== Maps API ==========
export const mapsAPI = {
  getAll: () => fetchAPI('/maps'),
  
  getById: (id) => fetchAPI(`/maps/${id}`),
  
  create: (data) => fetchAPI('/maps', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  bulkCreate: (maps) => fetchAPI('/maps/bulk', {
    method: 'POST',
    body: JSON.stringify(maps),
  }),
  
  update: (id, data) => fetchAPI(`/maps/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  delete: (id) => fetchAPI(`/maps/${id}`, {
    method: 'DELETE',
  }),
  
  deleteAll: () => fetchAPI('/maps', {
    method: 'DELETE',
  }),
};

// ========== Robots API ==========
export const robotsAPI = {
  getAll: () => fetchAPI('/robots'),
  
  getById: (id) => fetchAPI(`/robots/${id}`),
  
  create: (data) => fetchAPI('/robots', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  bulkCreate: (robots) => fetchAPI('/robots/bulk', {
    method: 'POST',
    body: JSON.stringify(robots),
  }),
  
  update: (id, data) => fetchAPI(`/robots/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  updatePosition: (id, x, y) => fetchAPI(`/robots/${id}/position`, {
    method: 'PATCH',
    body: JSON.stringify({ x, y }),
  }),
  
  updateStatus: (id, status) => fetchAPI(`/robots/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  delete: (id) => fetchAPI(`/robots/${id}`, {
    method: 'DELETE',
  }),
  
  deleteAll: () => fetchAPI('/robots', {
    method: 'DELETE',
  }),
};

// ========== Tasks API ==========
export const tasksAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/tasks${queryString ? `?${queryString}` : ''}`);
  },
  
  getById: (id) => fetchAPI(`/tasks/${id}`),
  
  create: (data) => fetchAPI('/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  
  bulkCreate: (tasks) => fetchAPI('/tasks/bulk', {
    method: 'POST',
    body: JSON.stringify(tasks),
  }),
  
  update: (id, data) => fetchAPI(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  
  updateStatus: (id, status) => fetchAPI(`/tasks/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  }),
  
  assignRobot: (id, robotId) => fetchAPI(`/tasks/${id}/assign`, {
    method: 'PATCH',
    body: JSON.stringify({ robotId }),
  }),
  
  delete: (id) => fetchAPI(`/tasks/${id}`, {
    method: 'DELETE',
  }),
  
  deleteAll: () => fetchAPI('/tasks', {
    method: 'DELETE',
  }),
};

// ========== Utility API ==========
export const utilityAPI = {
  health: () => fetchAPI('/health'),
  
  getAllData: () => fetchAPI('/data'),
};

export default {
  maps: mapsAPI,
  robots: robotsAPI,
  tasks: tasksAPI,
  utility: utilityAPI,
};

