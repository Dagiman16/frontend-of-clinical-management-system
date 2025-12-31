// Nurse Dashboard Types
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  roomNumber: string;
  bedNumber: string;
  ward: string;
  admissionDate: string;
  condition: 'Stable' | 'Critical' | 'Improving' | 'Deteriorating';
  diagnosis: string;
  assignedDoctor: string;
  lastVitalsTime: string;
  vitals: {
    temperature: string;
    bloodPressure: string;
    heartRate: string;
    oxygenSaturation: string;
    respiratoryRate: string;
    painLevel: number;
  };
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    nextDue: string;
    status: 'Due' | 'Given' | 'Overdue';
  }>;
  alerts: Array<{
    type: 'Critical Vitals' | 'Medication Due' | 'Doctor Request' | 'Emergency';
    message: string;
    time: string;
    priority: 'High' | 'Medium' | 'Low';
  }>;
}

export interface Ward {
  id: string;
  name: string;
  totalBeds: number;
  occupiedBeds: number;
  availableBeds: number;
  patients: Patient[];
}

export interface VitalSigns {
  patientId: string;
  temperature: string;
  bloodPressure: string;
  heartRate: string;
  oxygenSaturation: string;
  respiratoryRate: string;
  painLevel: number;
  recordedBy: string;
  recordedAt: string;
  notes?: string;
}

export interface Alert {
  id: string;
  patientId: string;
  patientName: string;
  type: 'Critical Vitals' | 'Medication Due' | 'Doctor Request' | 'Emergency';
  message: string;
  time: string;
  priority: 'High' | 'Medium' | 'Low';
  acknowledged: boolean;
  roomNumber: string;
}

export interface NurseDashboardData {
  totalPatients: number;
  criticalPatients: number;
  medicationsDue: number;
  activeAlerts: number;
  patients: Patient[];
  wards: Ward[];
  alerts: Alert[];
  todayAdmissions: number;
  todayDischarges: number;
}