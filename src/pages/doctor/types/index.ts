// Doctor Dashboard Types

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  patientId: string;
  phone?: string;
  email?: string;
  address?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
}

export interface Appointment {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  appointmentTime: string;
  visitReason: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
  admissionType: 'OPD' | 'IPD';
  priority: 'normal' | 'urgent' | 'emergency';
  patientPhone?: string;
  roomNumber?: string;
  lastVisit?: string;
}

export interface QueuePatient {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  waitingTime: string;
  priority: 'normal' | 'urgent' | 'emergency';
  visitReason: string;
  queueNumber: number;
  estimatedTime: string;
  vitalSigns?: {
    temperature?: string;
    bloodPressure?: string;
    heartRate?: string;
    oxygenSaturation?: string;
    respiratoryRate?: string;
  };
}

export interface LabResult {
  id: string;
  patientName: string;
  patientAge: number;
  testType: string;
  testDate: string;
  status: 'pending' | 'completed' | 'abnormal' | 'critical';
  results?: LabParameter[];
  urgency: 'routine' | 'urgent' | 'stat';
  requestedBy: string;
  comments?: string;
  reportUrl?: string;
}

export interface LabParameter {
  parameter: string;
  value: string;
  normalRange: string;
  status: 'normal' | 'high' | 'low' | 'critical';
  unit?: string;
}

export interface Medication {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  route?: 'Oral' | 'IV' | 'IM' | 'Topical' | 'Inhaled';
}

export interface Prescription {
  id: string;
  patientName: string;
  patientAge: number;
  prescriptionDate: string;
  status: 'active' | 'completed' | 'stopped' | 'expired';
  medications: Medication[];
  diagnosis: string;
  doctorNotes?: string;
  pharmacyStatus: 'pending' | 'dispensed' | 'partially-dispensed';
}

export interface Diagnosis {
  id: string;
  patientId: string;
  diagnosisDate: string;
  primaryDiagnosis: string;
  secondaryDiagnoses?: string[];
  symptoms: string[];
  clinicalFindings: string[];
  treatmentPlan: string;
  followUpDate?: string;
  doctorNotes?: string;
}

export interface VitalSigns {
  id: string;
  patientId: string;
  recordedDate: string;
  temperature: string;
  bloodPressure: string;
  heartRate: string;
  respiratoryRate: string;
  oxygenSaturation: string;
  weight?: string;
  height?: string;
  bmi?: string;
  recordedBy: string;
}

export interface PatientHistory {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  patientId: string;
  lastVisit: string;
  totalVisits: number;
  chronicConditions: string[];
  allergies: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  visits: Visit[];
  prescriptions: Prescription[];
  labResults: LabResult[];
}

export interface Visit {
  id: string;
  date: string;
  diagnosis: string;
  symptoms: string[];
  treatment: string;
  followUp?: string;
  vitalSigns?: VitalSigns;
  doctorNotes?: string;
}

export interface DoctorStats {
  todayAppointments: number;
  patientsInQueue: number;
  pendingLabResults: number;
  activePrescriptions: number;
  completedVisits: number;
  emergencyCases: number;
}

export type AppointmentStatus = 'waiting' | 'in-progress' | 'completed' | 'cancelled';
export type Priority = 'normal' | 'urgent' | 'emergency';
export type AdmissionType = 'OPD' | 'IPD';
export type LabStatus = 'pending' | 'completed' | 'abnormal' | 'critical';
export type PrescriptionStatus = 'active' | 'completed' | 'stopped' | 'expired';
export type PharmacyStatus = 'pending' | 'dispensed' | 'partially-dispensed';