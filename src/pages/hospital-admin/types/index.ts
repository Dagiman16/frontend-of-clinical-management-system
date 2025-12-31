export interface Department {
  id: string;
  name: string;
  head: string;
  staffCount: number;
  patientsToday: number;
  status: 'Active' | 'Maintenance' | 'Closed';
  capacity: number;
  occupancy: number;
}

export interface PendingRegistration {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Staff';
  department: string;
  email: string;
  phone: string;
  submittedDate: string;
  experience: string;
  specialty?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Doctor' | 'Nurse' | 'Staff';
  department: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  joinDate: string;
  patientsToday?: number;
  rating?: number;
}

export interface DashboardStats {
  totalStaff: number;
  totalPatientsToday: number;
  avgOccupancy: number;
  activeDepartments: number;
  pendingApprovalsCount: number;
}

export interface NewDepartment {
  name: string;
  head: string;
  capacity: number;
  description: string;
}

export interface NewStaff {
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  specialty: string;
}