import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

interface PatientDashboardData {
  appointments: Array<{
    id: string;
    date: string;
    time: string;
    doctor: string;
    department: string;
    type: string;
    status: string;
    location: string;
    notes?: string;
  }>;
  medicalHistory: Array<{
    id: string;
    date: string;
    type: string;
    title: string;
    doctor: string;
    department: string;
    description: string;
    diagnosis?: string;
    treatment?: string;
    medications?: string[];
    notes?: string;
    attachments?: string[];
  }>;
  prescriptions: Array<{
    id: string;
    medication: string;
    dosage: string;
    frequency: string;
    quantity: string;
    refillsRemaining: number;
    prescribedDate: string;
    expiryDate: string;
    doctor: string;
    department: string;
    status: string;
    instructions: string;
  }>;
  labResults: Array<{
    id: string;
    testName: string;
    category: string;
    date: string;
    doctor: string;
    department: string;
    status: string;
    results?: Array<{
      parameter: string;
      value: string;
      unit: string;
      referenceRange: string;
      status: string;
    }>;
    summary?: string;
    notes?: string;
    attachments?: string[];
  }>;
  notifications: number;
  healthMetrics: {
    lastVisit: string;
    nextAppointment: string;
    activePrescriptions: number;
    pendingResults: number;
  };
}

export function usePatientData() {
  const [dashboardData, setDashboardData] = useState<PatientDashboardData>({
    appointments: [],
    medicalHistory: [],
    prescriptions: [],
    labResults: [],
    notifications: 0,
    healthMetrics: {
      lastVisit: '',
      nextAppointment: '',
      activePrescriptions: 0,
      pendingResults: 0
    }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentUser = useAuthStore((s) => s.user);

  const fetchPatientData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock patient data - in a real app, this would come from API
      const mockData: PatientDashboardData = {
        appointments: [
          {
            id: '1',
            date: '2024-12-26',
            time: '10:00 AM',
            doctor: 'Dr. Sarah Johnson',
            department: 'Cardiology',
            type: 'Follow-up',
            status: 'confirmed',
            location: 'Room 205, Cardiology Wing',
            notes: 'Bring previous test results'
          },
          {
            id: '2',
            date: '2024-12-28',
            time: '2:30 PM',
            doctor: 'Dr. Michael Chen',
            department: 'Laboratory',
            type: 'Lab Work',
            status: 'scheduled',
            location: 'Lab Building, Floor 1',
            notes: 'Fasting required - no food 12 hours before'
          }
        ],
        medicalHistory: [
          {
            id: '1',
            date: '2024-12-20',
            type: 'visit',
            title: 'Cardiology Follow-up',
            doctor: 'Dr. Sarah Johnson',
            department: 'Cardiology',
            description: 'Regular follow-up for hypertension management',
            diagnosis: 'Essential Hypertension (I10)',
            treatment: 'Continue current medication regimen',
            medications: ['Lisinopril 10mg', 'Hydrochlorothiazide 25mg'],
            notes: 'Blood pressure well controlled. Patient reports no side effects.',
            attachments: ['BP_Chart_Dec2024.pdf', 'ECG_Results.pdf']
          },
          {
            id: '2',
            date: '2024-12-18',
            type: 'test',
            title: 'Comprehensive Metabolic Panel',
            doctor: 'Dr. Michael Chen',
            department: 'Laboratory',
            description: 'Routine blood work for metabolic assessment',
            notes: 'All values within normal limits. Cholesterol levels improved.',
            attachments: ['Lab_Results_Dec18.pdf']
          }
        ],
        prescriptions: [
          {
            id: '1',
            medication: 'Lisinopril',
            dosage: '10mg',
            frequency: 'Once daily',
            quantity: '30 tablets',
            refillsRemaining: 3,
            prescribedDate: '2024-10-08',
            expiryDate: '2025-10-08',
            doctor: 'Dr. Sarah Johnson',
            department: 'Cardiology',
            status: 'active',
            instructions: 'Take one tablet by mouth once daily in the morning. May be taken with or without food.'
          },
          {
            id: '2',
            medication: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily',
            quantity: '60 tablets',
            refillsRemaining: 2,
            prescribedDate: '2024-11-15',
            expiryDate: '2025-11-15',
            doctor: 'Dr. Emily Davis',
            department: 'Endocrinology',
            status: 'active',
            instructions: 'Take one tablet by mouth twice daily with meals to reduce stomach upset.'
          }
        ],
        labResults: [
          {
            id: '1',
            testName: 'Comprehensive Metabolic Panel',
            category: 'Blood Chemistry',
            date: '2024-12-18',
            doctor: 'Dr. Michael Chen',
            department: 'Laboratory',
            status: 'completed',
            summary: 'All values within normal limits. Cholesterol levels have improved since last test.',
            results: [
              { parameter: 'Glucose', value: '95', unit: 'mg/dL', referenceRange: '70-100', status: 'normal' },
              { parameter: 'Total Cholesterol', value: '180', unit: 'mg/dL', referenceRange: '<200', status: 'normal' },
              { parameter: 'HDL Cholesterol', value: '55', unit: 'mg/dL', referenceRange: '>40', status: 'normal' }
            ],
            attachments: ['CMP_Results_Dec18_2024.pdf']
          },
          {
            id: '2',
            testName: 'Urinalysis',
            category: 'Urology',
            date: '2024-12-22',
            doctor: 'Dr. Michael Chen',
            department: 'Laboratory',
            status: 'pending',
            summary: 'Results pending. Expected within 24 hours.'
          }
        ],
        notifications: 3,
        healthMetrics: {
          lastVisit: '2024-12-20',
          nextAppointment: '2024-12-26',
          activePrescriptions: 2,
          pendingResults: 1
        }
      };

      setDashboardData(mockData);
    } catch (err) {
      setError('Failed to load patient data');
      console.error('Error fetching patient data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'Patient' || currentUser?.role === 'patient') {
      fetchPatientData();
    }
  }, [currentUser]);

  const refreshData = async () => {
    if (currentUser?.role === 'Patient' || currentUser?.role === 'patient') {
      await fetchPatientData();
    }
  };

  return {
    dashboardData,
    isLoading,
    error,
    refreshData
  };
}

// Helper functions for patient data
export const getUpcomingAppointments = (appointments: PatientDashboardData['appointments']) => {
  const today = new Date();
  return appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    return aptDate >= today && (apt.status === 'scheduled' || apt.status === 'confirmed');
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

export const getActivePrescriptions = (prescriptions: PatientDashboardData['prescriptions']) => {
  return prescriptions.filter(rx => rx.status === 'active');
};

export const getPendingLabResults = (labResults: PatientDashboardData['labResults']) => {
  return labResults.filter(result => result.status === 'pending' || result.status === 'in_progress');
};

export const getRecentMedicalHistory = (history: PatientDashboardData['medicalHistory'], limit = 5) => {
  return history
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};

export const getHealthSummary = (data: PatientDashboardData) => {
  const upcomingAppointments = getUpcomingAppointments(data.appointments);
  const activePrescriptions = getActivePrescriptions(data.prescriptions);
  const pendingResults = getPendingLabResults(data.labResults);
  
  return {
    nextAppointment: upcomingAppointments[0] || null,
    activePrescriptionCount: activePrescriptions.length,
    pendingResultCount: pendingResults.length,
    lastVisit: data.healthMetrics.lastVisit,
    totalNotifications: data.notifications
  };
};