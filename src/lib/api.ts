// ===============================
// Mock API for WU-CMS Frontend (No Backend Required)
// ===============================

// Mock data storage
const mockData = {
  users: [
    {
      id: '1',
      email: 'admin@wu-cms.com',
      firstName: 'System',
      lastName: 'Administrator',
      fullName: 'System Administrator',
      name: 'System Administrator',
      role: 'system_admin',
      hospital: null,
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '2',
      email: 'hospital.admin@wu-cms.com',
      firstName: 'Hospital',
      lastName: 'Administrator',
      fullName: 'Hospital Administrator',
      name: 'Hospital Administrator',
      role: 'hospital_admin',
      hospital: 'hospital-1',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '3',
      email: 'doctor@wu-cms.com',
      firstName: 'Dr. John',
      lastName: 'Smith',
      fullName: 'Dr. John Smith',
      name: 'Dr. John Smith',
      phone: '+1-555-0130',
      role: 'doctor',
      hospital: 'hospital-1',
      department: 'Internal Medicine',
      specialization: 'Internal Medicine',
      licenseNumber: 'MD-2024-001',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '4',
      email: 'nurse@wu-cms.com',
      firstName: 'Sarah',
      lastName: 'Johnson',
      fullName: 'Sarah Johnson',
      name: 'Sarah Johnson',
      phone: '+1-555-0140',
      role: 'nurse',
      hospital: 'hospital-1',
      department: 'ICU',
      licenseNumber: 'RN-2024-001',
      shift: 'Day Shift (7AM-7PM)',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '5',
      email: 'receptionist@wu-cms.com',
      firstName: 'Emily',
      lastName: 'Davis',
      fullName: 'Emily Davis',
      name: 'Emily Davis',
      phone: '+1-555-0150',
      role: 'receptionist',
      hospital: 'hospital-1',
      department: 'Front Desk',
      shift: 'Day Shift (8AM-5PM)',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '6',
      email: 'lab@wu-cms.com',
      firstName: 'Michael',
      lastName: 'Chen',
      fullName: 'Michael Chen',
      name: 'Michael Chen',
      phone: '+1-555-0160',
      role: 'lab_technician',
      hospital: 'hospital-1',
      department: 'Laboratory',
      licenseNumber: 'MLT-2024-001',
      shift: 'Day Shift (7AM-4PM)',
      specialization: 'Clinical Laboratory Science',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '7',
      email: 'pharmacist@wu-cms.com',
      firstName: 'Lisa',
      lastName: 'Rodriguez',
      fullName: 'Lisa Rodriguez',
      name: 'Lisa Rodriguez',
      phone: '+1-555-0170',
      role: 'pharmacist',
      hospital: 'hospital-1',
      department: 'Pharmacy',
      licenseNumber: 'PharmD-2024-001',
      shift: 'Day Shift (8AM-6PM)',
      specialization: 'Clinical Pharmacy',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '8',
      email: 'patient@wu-cms.com',
      firstName: 'John',
      lastName: 'Patient',
      fullName: 'John Patient',
      name: 'John Patient',
      phone: '+1-555-0180',
      role: 'patient',
      hospital: 'hospital-1',
      department: null,
      patientId: 'PAT-2024-001',
      dateOfBirth: '1985-03-15',
      bloodType: 'O+',
      allergies: ['Penicillin', 'Shellfish'],
      emergencyContact: {
        name: 'Jane Patient',
        relationship: 'Spouse',
        phone: '+1-555-0181'
      },
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
    {
      id: '9',
      email: 'accountant@wu-cms.com',
      firstName: 'Robert',
      lastName: 'Thompson',
      fullName: 'Robert Thompson',
      name: 'Robert Thompson',
      phone: '+1-555-0190',
      role: 'accountant',
      hospital: 'hospital-1',
      department: 'Finance',
      licenseNumber: 'ACC-2024-001',
      shift: 'Day Shift (8AM-5PM)',
      specialization: 'Healthcare Finance',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
      lastLogin: new Date().toISOString(),
    },
  ],
  hospitals: [
    {
      id: 'hospital-1',
      name: 'Washington University Medical Center',
      address: '123 Medical Drive, St. Louis, MO 63110',
      phone: '+1 (314) 555-0100',
      email: 'info@wumc.edu',
      state: 'Missouri',
      region: 'Midwest',
      isActive: true,
      departments: ['Emergency', 'Cardiology', 'Neurology', 'Pediatrics'],
      totalBeds: 500,
      availableBeds: 120,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 'hospital-2',
      name: 'Barnes-Jewish Hospital',
      address: '456 Healthcare Blvd, St. Louis, MO 63110',
      phone: '+1 (314) 555-0200',
      email: 'contact@bjh.org',
      state: 'Missouri',
      region: 'Midwest',
      isActive: true,
      departments: ['Surgery', 'Oncology', 'Orthopedics', 'ICU'],
      totalBeds: 750,
      availableBeds: 85,
      createdAt: '2024-01-01T00:00:00Z',
    },
  ],
  roles: [
    { id: 'system_admin', name: 'System Administrator', permissions: ['all'] },
    { id: 'hospital_admin', name: 'Hospital Administrator', permissions: ['hospital_management', 'user_management'] },
    { id: 'doctor', name: 'Doctor', permissions: ['patient_management', 'appointment_management'] },
    { id: 'nurse', name: 'Nurse', permissions: ['patient_care', 'appointment_view'] },
    { id: 'personnel', name: 'Personnel', permissions: ['basic_access'] },
  ],
  patients: [
    {
      id: 'patient-1',
      name: 'Jane Doe',
      email: 'jane.doe@email.com',
      phone: '+1 (314) 555-1001',
      dateOfBirth: '1985-05-15',
      address: '789 Patient St, St. Louis, MO 63110',
      hospital: 'hospital-1',
      status: 'active',
      createdAt: '2024-01-15T00:00:00Z',
    },
    {
      id: 'patient-2',
      name: 'John Patient',
      email: 'john.patient@email.com',
      phone: '+1 (314) 555-1002',
      dateOfBirth: '1978-12-03',
      address: '321 Health Ave, St. Louis, MO 63110',
      hospital: 'hospital-1',
      status: 'active',
      createdAt: '2024-01-20T00:00:00Z',
    },
  ],
  appointments: [
    {
      id: 'appointment-1',
      patientId: 'patient-1',
      doctorId: '3',
      hospitalId: 'hospital-1',
      date: '2024-12-26T10:00:00Z',
      type: 'consultation',
      status: 'scheduled',
      notes: 'Regular checkup',
      createdAt: '2024-12-20T00:00:00Z',
    },
    {
      id: 'appointment-2',
      patientId: 'patient-2',
      doctorId: '3',
      hospitalId: 'hospital-1',
      date: '2024-12-27T14:30:00Z',
      type: 'follow-up',
      status: 'scheduled',
      notes: 'Follow-up appointment',
      createdAt: '2024-12-21T00:00:00Z',
    },
  ],
};

// Mock authentication state
let currentUser: any = null;
let authToken: string | null = null;

// Helper function to simulate API delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Helper function to get stored token
function getStoredToken(): string | null {
  return localStorage.getItem('wu-cms-token') || authToken;
}

// Helper function to check authentication
function isAuthenticated(): boolean {
  const token = getStoredToken();
  return token !== null && token !== 'null' && token !== 'undefined';
}

// Mock API request handler
async function mockApiRequest<T>(
  endpoint: string,
  options: any = {}
): Promise<T> {
  await delay(); // Simulate network delay

  console.log('Mock API request:', endpoint, options);

  // Handle authentication endpoints
  if (endpoint === 'auth/login') {
    const { email, password } = JSON.parse(options.body || '{}');
    const user = mockData.users.find(u => u.email === email);
    
    console.log('Login attempt:', { email, password, foundUser: !!user });
    
    if (user && password === 'password') { // Simple password check for demo
      authToken = 'mock-jwt-token-' + Date.now();
      currentUser = user;
      localStorage.setItem('wu-cms-token', authToken);
      localStorage.setItem('wu-cms-user', JSON.stringify(user));
      
      console.log('Login successful, stored user:', user);
      
      return {
        success: true,
        data: {
          token: authToken,
          user: user,
        },
        message: 'Login successful',
      } as T;
    } else {
      throw new Error('Invalid credentials');
    }
  }

  if (endpoint === 'auth/me') {
    console.log('Auth/me request, checking authentication...');
    if (!isAuthenticated()) {
      console.log('Not authenticated for auth/me');
      throw new Error('Unauthorized');
    }
    const userData = currentUser || JSON.parse(localStorage.getItem('wu-cms-user') || '{}');
    console.log('Returning user data for auth/me:', userData);
    return {
      success: true,
      data: {
        user: userData  // Wrap user data in a user object to match expected structure
      },
    } as T;
  }

  if (endpoint === 'auth/logout') {
    console.log('Logout request');
    authToken = null;
    currentUser = null;
    localStorage.removeItem('wu-cms-token');
    localStorage.removeItem('wu-cms-user');
    return { success: true, message: 'Logged out successfully' } as T;
  }

  if (endpoint === 'auth/profile') {
    console.log('Profile update request');
    if (!isAuthenticated()) {
      console.log('Not authenticated for profile update');
      throw new Error('Unauthorized');
    }
    
    const updateData = JSON.parse(options.body || '{}');
    const userData = currentUser || JSON.parse(localStorage.getItem('wu-cms-user') || '{}');
    
    // Update user data with new information
    const updatedUser = {
      ...userData,
      ...updateData,
      fullName: updateData.name || userData.fullName,
      name: updateData.name || userData.name
    };
    
    // Update stored data
    currentUser = updatedUser;
    localStorage.setItem('wu-cms-user', JSON.stringify(updatedUser));
    
    console.log('Profile updated:', updatedUser);
    return {
      success: true,
      data: {
        user: updatedUser
      },
      message: 'Profile updated successfully'
    } as T;
  }

  // Check authentication for protected endpoints
  if (!isAuthenticated() && !endpoint.startsWith('auth/')) {
    throw new Error('Unauthorized');
  }

  // Handle other endpoints with mock data
  if (endpoint === 'users' || endpoint.startsWith('users?')) {
    return { success: true, data: mockData.users, total: mockData.users.length } as T;
  }

  if (endpoint === 'hospitals' || endpoint.startsWith('hospitals?')) {
    return { success: true, data: mockData.hospitals, total: mockData.hospitals.length } as T;
  }

  if (endpoint === 'roles') {
    return { success: true, data: mockData.roles } as T;
  }

  if (endpoint === 'system/stats' || endpoint === 'system/overview') {
    return {
      success: true,
      data: {
        totalUsers: mockData.users.length,
        totalHospitals: mockData.hospitals.length,
        totalPatients: mockData.patients.length,
        totalAppointments: mockData.appointments.length,
        activeUsers: mockData.users.filter(u => u.isActive).length,
        systemHealth: 'healthy',
        uptime: '99.9%',
        lastBackup: new Date().toISOString(),
      },
    } as T;
  }

  if (endpoint === 'system/health') {
    return {
      success: true,
      data: {
        status: 'healthy',
        database: 'connected',
        services: 'running',
        uptime: '99.9%',
      },
    } as T;
  }

  // Default response for unhandled endpoints
  return { success: true, data: [], message: 'Mock response' } as T;
}

// ===============================
// API METHODS - Mock Implementation for Frontend-Only Mode
// ===============================
export const api = {
  // -------- AUTH --------
  auth: {
    // Login with email and password
    login: (email: string, password: string) =>
      mockApiRequest("auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),

    // Get current user info
    getMe: (token?: string) => 
      mockApiRequest("auth/me", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    // Logout
    logout: (token?: string) =>
      mockApiRequest("auth/logout", {
        method: "POST",
        token: token || getStoredToken() || undefined,
      }),

    // Refresh token (mock implementation)
    refresh: (refreshToken: string) =>
      mockApiRequest("auth/refresh", {
        method: "POST",
        body: JSON.stringify({ refreshToken }),
      }),

    // Change password (mock implementation)
    changePassword: (currentPassword: string, newPassword: string, token?: string) =>
      mockApiRequest("auth/change-password", {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify({ currentPassword, newPassword }),
      }),

    // Update profile (mock implementation)
    updateProfile: (profileData: any, token?: string) =>
      mockApiRequest("auth/profile", {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(profileData),
      }),

    // Upload profile image (mock implementation)
    uploadProfileImage: (imageFile: File, token?: string) => {
      return mockApiRequest("auth/upload-profile-image", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify({ filename: imageFile.name }),
      });
    },
  },

  // -------- USERS --------
  users: {
    getAll: (token?: string, params?: any) => {
      const queryString = params ? `?${new URLSearchParams(params)}` : '';
      return mockApiRequest(`users${queryString}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      });
    },

    getById: (id: string, token?: string) =>
      mockApiRequest(`users/${id}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    create: (data: any, token?: string) =>
      mockApiRequest("users", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    update: (id: string, data: any, token?: string) =>
      mockApiRequest(`users/${id}`, {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    delete: (id: string, token?: string) =>
      mockApiRequest(`users/${id}`, { 
        method: "DELETE", 
        token: token || getStoredToken() || undefined 
      }),

    getStats: (token?: string) =>
      mockApiRequest("users/stats/overview", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),
  },

  // -------- HOSPITALS --------
  hospitals: {
    getAll: (params?: any, token?: string) => {
      const queryString = params ? `?${new URLSearchParams(params)}` : '';
      return mockApiRequest(`hospitals${queryString}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      });
    },

    getById: (id: string, token?: string) =>
      mockApiRequest(`hospitals/${id}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    create: (data: any, token?: string) =>
      mockApiRequest("hospitals", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    update: (id: string, data: any, token?: string) =>
      mockApiRequest(`hospitals/${id}`, {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    delete: (id: string, token?: string) =>
      mockApiRequest(`hospitals/${id}`, { 
        method: "DELETE", 
        token: token || getStoredToken() || undefined 
      }),

    getStats: (id: string, token?: string) =>
      mockApiRequest(`hospitals/${id}/stats`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getByRegion: (state: string, token?: string) =>
      mockApiRequest(`hospitals/region/${state}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),
  },

  // -------- ROLES --------
  roles: {
    getAll: (token?: string) =>
      mockApiRequest("roles", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getPermissions: (token?: string) =>
      mockApiRequest("roles/permissions", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getStats: (token?: string) =>
      mockApiRequest("roles/stats/overview", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    create: (data: any, token?: string) =>
      mockApiRequest("roles", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),
  },

  // -------- SYSTEM --------
  system: {
    getHealth: (token?: string) =>
      mockApiRequest("system/health", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getStats: (token?: string) =>
      mockApiRequest("system/stats", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getOverview: (token?: string) =>
      mockApiRequest("system/overview", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getInfo: (token?: string) =>
      mockApiRequest("system/info", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    // Mock implementations for other system methods
    initConfigs: (token?: string) =>
      mockApiRequest("system/init-configs", {
        method: "POST",
        token: token || getStoredToken() || undefined,
      }),

    recordMetrics: (token?: string) =>
      mockApiRequest("system/metrics", {
        method: "POST",
        token: token || getStoredToken() || undefined,
      }),

    toggleMaintenance: (enabled: boolean, message: string, token?: string) =>
      mockApiRequest("system/maintenance", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify({ enabled, message }),
      }),

    backup: (token?: string) =>
      mockApiRequest("system/backup", {
        method: "POST",
        token: token || getStoredToken() || undefined,
      }),

    getAuditLogs: (token?: string, params?: any) => {
      const queryString = params ? `?${new URLSearchParams(params)}` : '';
      return mockApiRequest(`system/audit-logs${queryString}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      });
    },

    getConfig: (token?: string) =>
      mockApiRequest("system/config", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    updateConfig: (data: any, token?: string) =>
      mockApiRequest("system/config", {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),
  },

  // -------- PATIENTS --------
  patients: {
    getAll: (token?: string, params?: any) => {
      const queryString = params ? `?${new URLSearchParams(params)}` : '';
      return mockApiRequest(`patients${queryString}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      });
    },

    getById: (id: string, token?: string) =>
      mockApiRequest(`patients/${id}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    create: (data: any, token?: string) =>
      mockApiRequest("patients", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    update: (id: string, data: any, token?: string) =>
      mockApiRequest(`patients/${id}`, {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    delete: (id: string, token?: string) =>
      mockApiRequest(`patients/${id}`, { 
        method: "DELETE", 
        token: token || getStoredToken() || undefined 
      }),
  },

  // -------- APPOINTMENTS --------
  appointments: {
    getAll: (token?: string, params?: any) => {
      const queryString = params ? `?${new URLSearchParams(params)}` : '';
      return mockApiRequest(`appointments${queryString}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      });
    },

    getById: (id: string, token?: string) =>
      mockApiRequest(`appointments/${id}`, { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    create: (data: any, token?: string) =>
      mockApiRequest("appointments", {
        method: "POST",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    update: (id: string, data: any, token?: string) =>
      mockApiRequest(`appointments/${id}`, {
        method: "PUT",
        token: token || getStoredToken() || undefined,
        body: JSON.stringify(data),
      }),

    delete: (id: string, token?: string) =>
      mockApiRequest(`appointments/${id}`, { 
        method: "DELETE", 
        token: token || getStoredToken() || undefined 
      }),
  },

  // -------- LEGACY ENDPOINTS (Simplified for mock) --------
  dashboard: {
    getStats: (token?: string) =>
      mockApiRequest("system/stats", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),
  },

  admin: {
    getSummary: (token?: string) =>
      mockApiRequest("system/stats", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),

    getLogs: (token?: string, limit?: number) =>
      mockApiRequest(`system/audit-logs${limit ? `?limit=${limit}` : ""}`, {
        method: "GET",
        token: token || getStoredToken() || undefined,
      }),

    getBackupStatus: (token?: string) =>
      mockApiRequest("system/health", { 
        method: "GET", 
        token: token || getStoredToken() || undefined 
      }),
  },
};

export default api;
