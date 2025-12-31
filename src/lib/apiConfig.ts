// API Configuration for WU-CMS Frontend (Mock Mode - No Backend Required)

export const API_CONFIG = {
  BASE_URL: 'mock://frontend-only', // Mock URL for frontend-only mode
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
  MODE: 'FRONTEND_ONLY', // Indicates this is running in frontend-only mode
};

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
    CHANGE_PASSWORD: '/auth/change-password',
  },
  
  // Users
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    GET: (id: string) => `/users/${id}`,
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
    STATS: '/users/stats/overview',
  },
  
  // Hospitals
  HOSPITALS: {
    LIST: '/hospitals',
    CREATE: '/hospitals',
    GET: (id: string) => `/hospitals/${id}`,
    UPDATE: (id: string) => `/hospitals/${id}`,
    DELETE: (id: string) => `/hospitals/${id}`,
    STATS: (id: string) => `/hospitals/${id}/stats`,
    BY_REGION: (state: string) => `/hospitals/region/${state}`,
  },
  
  // Patients
  PATIENTS: {
    LIST: '/patients',
    CREATE: '/patients',
    GET: (id: string) => `/patients/${id}`,
    UPDATE: (id: string) => `/patients/${id}`,
    DELETE: (id: string) => `/patients/${id}`,
  },
  
  // Appointments
  APPOINTMENTS: {
    LIST: '/appointments',
    CREATE: '/appointments',
    GET: (id: string) => `/appointments/${id}`,
    UPDATE: (id: string) => `/appointments/${id}`,
    DELETE: (id: string) => `/appointments/${id}`,
  },
  
  // Roles
  ROLES: {
    LIST: '/roles',
    CREATE: '/roles',
    GET: (id: string) => `/roles/${id}`,
    PERMISSIONS: '/roles/permissions',
    STATS: '/roles/stats/overview',
  },
  
  // System
  SYSTEM: {
    HEALTH: '/system/health',
    STATS: '/system/stats',
    BACKUP: '/system/backup',
    AUDIT_LOGS: '/system/audit-logs',
    CONFIG: '/system/config',
  },
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  TIMEOUT: 'Request timeout. Please try again.',
} as const;