import { create } from 'zustand';
import { api } from '@/lib/api';

interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  name?: string;
  email: string;
  phone?: string;
  role: string;
  employeeId?: string;
  department?: string;
  hospital?: any;
  permissions?: string[];
  profileImage?: string;
  lastLogin?: string;
  specialization?: string;
  licenseNumber?: string;
  patientId?: string;
  dateOfBirth?: string;
  bloodType?: string;
  allergies?: string[];
  emergencyContact?: {
    name: string;
    relationship?: string;
    phone: string;
  };
  address?: string;
}

interface UpdateProfilePayload {
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  specialization?: string;
  licenseNumber?: string;
  department?: string;
}

interface LoginError {
  message: string;
  type: 'validation' | 'credentials' | 'server' | 'network';
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: LoginError | null;

  login: (email: string, password: string) => Promise<{ success: boolean; error?: LoginError }>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (newUser: User) => void;
  updateProfile: (payload: UpdateProfilePayload) => Promise<boolean>;
  refreshUser: () => Promise<void>;
  clearError: () => void;
  refreshAccessToken: () => Promise<boolean>;
}

// Initialize user from localStorage
const initializeUser = () => {
  const storedUser = localStorage.getItem('wu-cms-user');
  const storedToken = localStorage.getItem('wu-cms-token');
  const storedRefreshToken = localStorage.getItem('wu-cms-refresh-token');
  
  if (storedUser && storedToken) {
    try {
      const user = JSON.parse(storedUser);
      console.log('Initializing user from localStorage:', { user, token: storedToken });
      return { user, token: storedToken, refreshToken: storedRefreshToken };
    } catch (error) {
      console.error('Error parsing stored user:', error);
      // Clear corrupted data
      localStorage.removeItem('wu-cms-user');
      localStorage.removeItem('wu-cms-token');
      localStorage.removeItem('wu-cms-refresh-token');
    }
  }
  
  return { user: null, token: null, refreshToken: null };
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    
    try {
      console.log('Attempting login with:', { email, password });
      
      // Call the mock API
      const response = await api.auth.login(email, password);
      
      console.log('Login response:', response);
      
      if (response.success && response.data) {
        const { user, token, refreshToken } = response.data;
        
        console.log('Login successful, user data:', user);
        
        // Transform user data to match our interface
        const transformedUser: User = {
          id: user.id,
          firstName: user.firstName || user.name?.split(' ')[0] || '',
          lastName: user.lastName || user.name?.split(' ').slice(1).join(' ') || '',
          fullName: user.fullName || user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          name: user.name || user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          email: user.email,
          role: user.role === 'system_admin' ? 'Super Admin' : 
                user.role === 'hospital_admin' ? 'Hospital Admin' :
                user.role === 'doctor' ? 'Doctor' :
                user.role === 'nurse' ? 'Nurse' :
                user.role === 'receptionist' ? 'Receptionist' :
                user.role === 'lab_technician' ? 'Lab Technician' :
                user.role === 'pharmacist' ? 'Pharmacist' :
                user.role === 'accountant' ? 'Accountant' :
                user.role === 'billing_officer' ? 'Billing Officer' :
                user.role === 'patient' ? 'Patient' : user.role,
          employeeId: user.employeeId,
          department: user.department,
          hospital: user.hospital,
          permissions: user.permissions,
          profileImage: user.profileImage,
          lastLogin: user.lastLogin,
          specialization: user.specialization,
          licenseNumber: user.licenseNumber
        };

        console.log('Transformed user:', transformedUser);

        // Store in state and localStorage
        set({ 
          user: transformedUser, 
          token, 
          refreshToken,
          isAuthenticated: true, 
          isLoading: false,
          error: null 
        });
        
        localStorage.setItem('wu-cms-user', JSON.stringify(transformedUser));
        localStorage.setItem('wu-cms-token', token);
        if (refreshToken) {
          localStorage.setItem('wu-cms-refresh-token', refreshToken);
        }

        console.log('Auth state updated successfully');
        return { success: true };
      } else {
        const error: LoginError = {
          message: response.message || 'Login failed',
          type: 'server'
        };
        set({ isLoading: false, error });
        return { success: false, error };
      }
    } catch (error: any) {
      console.error('Login error:', error);
      
      let loginError: LoginError;
      
      if (error.message.includes('Invalid credentials')) {
        loginError = {
          message: 'Invalid email or password. Please check your credentials and try again.',
          type: 'credentials'
        };
      } else if (error.message.includes('Account is temporarily locked')) {
        loginError = {
          message: 'Account is temporarily locked due to too many failed login attempts. Please try again later.',
          type: 'credentials'
        };
      } else if (error.message.includes('Account is deactivated')) {
        loginError = {
          message: 'Account is deactivated. Please contact administrator.',
          type: 'credentials'
        };
      } else if (error.message.includes('Failed to fetch') || error.message.includes('Backend connection failed')) {
        loginError = {
          message: 'Unable to connect to server. Please check your internet connection and try again.',
          type: 'network'
        };
      } else if (error.message.includes('Validation failed')) {
        loginError = {
          message: 'Please provide valid email and password.',
          type: 'validation'
        };
      } else {
        loginError = {
          message: 'An unexpected error occurred. Please try again later.',
          type: 'server'
        };
      }
      
      set({ isLoading: false, error: loginError });
      return { success: false, error: loginError };
    }
  },

  signup: async (name, email, password) => {
    set({ isLoading: true, error: null });
    
    try {
      // For now, signup is not implemented in backend
      // This is a placeholder for future implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user: User = {
        id: `user-${Date.now()}`,
        name: name,
        email: email,
        role: 'User',
        profileImage: 'https://cdn-icons-png.flaticon.com/512/147/147142.png',
      };

      const token = 'frontend-only-token';
      
      set({ 
        user, 
        token, 
        refreshToken: null,
        isAuthenticated: true, 
        isLoading: false,
        error: null 
      });
      
      localStorage.setItem('wu-cms-user', JSON.stringify(user));
      localStorage.setItem('wu-cms-token', token);

      return true;
    } catch (error) {
      console.error('Signup failed:', error);
      set({ isLoading: false });
      return false;
    }
  },

  logout: () => {
    set({ 
      user: null, 
      token: null, 
      refreshToken: null,
      isAuthenticated: false,
      error: null 
    });
    localStorage.removeItem('wu-cms-user');
    localStorage.removeItem('wu-cms-token');
    localStorage.removeItem('wu-cms-refresh-token');
  },

  updateUser: (newUser) => {
    set((state) => {
      const updatedUser = { ...(state.user || {}), ...newUser };
      localStorage.setItem('wu-cms-user', JSON.stringify(updatedUser));
      return { user: updatedUser as User };
    });
  },

  updateProfile: async (payload) => {
    const currentState = get();
    if (!currentState.token) return false;

    set({ isLoading: true });
    
    try {
      const response = await api.auth.updateProfile(payload, currentState.token);
      
      if (response.success && response.data) {
        const { user } = response.data;
        
        const transformedUser: User = {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          fullName: user.fullName,
          name: user.fullName || `${user.firstName} ${user.lastName}`,
          email: user.email,
          phone: user.phone,
          role: user.role === 'super_admin' ? 'Super Admin' : 
                user.role === 'hospital_admin' ? 'Hospital Admin' :
                user.role === 'doctor' ? 'Doctor' :
                user.role === 'nurse' ? 'Nurse' :
                user.role === 'receptionist' ? 'Receptionist' :
                user.role === 'lab_technician' ? 'Lab Technician' :
                user.role === 'pharmacist' ? 'Pharmacist' :
                user.role === 'accountant' ? 'Accountant' :
                user.role === 'billing_officer' ? 'Billing Officer' :
                user.role === 'patient' ? 'Patient' : user.role,
          employeeId: user.employeeId,
          department: user.department,
          hospital: user.hospital,
          permissions: user.permissions,
          profileImage: user.profileImage,
          lastLogin: user.lastLogin,
          specialization: user.specialization,
          licenseNumber: user.licenseNumber
        };

        set({ user: transformedUser, isLoading: false });
        localStorage.setItem('wu-cms-user', JSON.stringify(transformedUser));
        return true;
      }
      
      set({ isLoading: false });
      return false;
    } catch (error) {
      console.error('Profile update failed:', error);
      set({ isLoading: false });
      return false;
    }
  },

  refreshUser: async () => {
    const currentState = get();
    if (!currentState.token) return;

    try {
      console.log('Refreshing user with token:', currentState.token);
      const response = await api.auth.getMe(currentState.token);
      
      console.log('Refresh user response:', response);
      
      if (response.success && response.data && response.data.user) {
        const user = response.data.user;
        
        console.log('User data from refresh:', user);
        
        const transformedUser: User = {
          id: user.id,
          firstName: user.firstName || user.name?.split(' ')[0] || '',
          lastName: user.lastName || user.name?.split(' ').slice(1).join(' ') || '',
          fullName: user.fullName || user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          name: user.name || user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          email: user.email,
          role: user.role === 'system_admin' ? 'Super Admin' : 
                user.role === 'hospital_admin' ? 'Hospital Admin' :
                user.role === 'doctor' ? 'Doctor' :
                user.role === 'nurse' ? 'Nurse' :
                user.role === 'receptionist' ? 'Receptionist' :
                user.role === 'lab_technician' ? 'Lab Technician' :
                user.role === 'pharmacist' ? 'Pharmacist' :
                user.role === 'accountant' ? 'Accountant' :
                user.role === 'billing_officer' ? 'Billing Officer' :
                user.role === 'patient' ? 'Patient' : user.role,
          employeeId: user.employeeId,
          department: user.department,
          hospital: user.hospital,
          permissions: user.permissions,
          profileImage: user.profileImage,
          lastLogin: user.lastLogin
        };

        console.log('Transformed user from refresh:', transformedUser);
        set({ user: transformedUser });
        localStorage.setItem('wu-cms-user', JSON.stringify(transformedUser));
      } else {
        console.warn('Invalid response from refresh user:', response);
      }
    } catch (error) {
      console.error('Refresh user failed:', error);
      // Don't logout on refresh failure for mock tokens
      if (currentState.token && currentState.token.startsWith('mock-jwt-token-')) {
        console.log('Ignoring refresh failure for mock token');
        return;
      }
      // If refresh fails with real token, logout the user
      get().logout();
    }
  },

  clearError: () => {
    set({ error: null });
  },

  refreshAccessToken: async () => {
    const currentState = get();
    if (!currentState.refreshToken) return false;

    try {
      const response = await api.auth.refresh(currentState.refreshToken);
      
      if (response.success && response.data) {
        const { token } = response.data;
        set({ token });
        localStorage.setItem('wu-cms-token', token);
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      // If refresh fails, logout the user
      get().logout();
      return false;
    }
  },
}));

// Initialize user on app load
const { user, token, refreshToken } = initializeUser();
if (user && token) {
  console.log('Setting initial auth state:', { user, token, isAuthenticated: true });
  useAuthStore.setState({ 
    user, 
    token, 
    refreshToken,
    isAuthenticated: true 
  });
} else {
  console.log('No stored auth data found, user needs to login');
}