// Receptionist Dashboard Types
export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  dateOfBirth: string;
  age: number;
  gender: 'Male' | 'Female';
  phone: string;
  email?: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
    groupNumber?: string;
    status: 'Active' | 'Inactive' | 'Pending' | 'Expired';
    copay?: string;
  };
  registrationDate: string;
  lastVisit?: string;
  status: 'Active' | 'Inactive';
  medicalRecordNumber: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  department: string;
  appointmentDate: string;
  appointmentTime: string;
  duration: number; // in minutes
  type: 'Consultation' | 'Follow-up' | 'Procedure' | 'Emergency' | 'Walk-in';
  status: 'Scheduled' | 'Confirmed' | 'Checked-in' | 'In-progress' | 'Completed' | 'Cancelled' | 'No-show';
  priority: 'Normal' | 'Urgent' | 'Emergency';
  reason: string;
  notes?: string;
  insuranceVerified: boolean;
  copayCollected: boolean;
  copayAmount?: string;
}

export interface CheckInOut {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: 'Waiting' | 'Called' | 'In-session' | 'Completed' | 'Left';
  waitingTime?: string;
  roomNumber?: string;
  notes?: string;
}

export interface Insurance {
  id: string;
  provider: string;
  name: string;
  phone: string;
  website?: string;
  acceptedPlans: string[];
  copayRequired: boolean;
  preAuthRequired: boolean;
  status: 'Active' | 'Inactive';
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  phone: string;
  email: string;
  schedule: {
    [key: string]: { // day of week
      start: string;
      end: string;
      slots: number;
    };
  };
  availability: 'Available' | 'Busy' | 'Off-duty';
}

export interface ReceptionistDashboardData {
  todayAppointments: number;
  checkedInPatients: number;
  waitingPatients: number;
  completedAppointments: number;
  newRegistrations: number;
  insuranceVerifications: number;
  appointments: Appointment[];
  patients: Patient[];
  checkInOuts: CheckInOut[];
  insuranceProviders: Insurance[];
  doctors: Doctor[];
  todayStats: {
    totalScheduled: number;
    totalCheckedIn: number;
    totalCompleted: number;
    totalCancelled: number;
    totalNoShows: number;
    averageWaitTime: string;
  };
}