import { useState, useEffect } from 'react';

interface DashboardData {
  todayAppointments: number;
  patientsInQueue: number;
  pendingLabResults: number;
  activePrescriptions: number;
  appointments: Array<{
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
  }>;
  patientQueue: Array<{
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
    };
  }>;
  labResults: Array<{
    id: string;
    patientName: string;
    patientAge: number;
    testType: string;
    testDate: string;
    status: 'pending' | 'completed' | 'abnormal' | 'critical';
    results?: Array<{
      parameter: string;
      value: string;
      normalRange: string;
      status: 'normal' | 'high' | 'low' | 'critical';
    }>;
    urgency: 'routine' | 'urgent' | 'stat';
    requestedBy: string;
    comments?: string;
  }>;
  prescriptions: Array<{
    id: string;
    patientName: string;
    patientAge: number;
    prescriptionDate: string;
    status: 'active' | 'completed' | 'stopped' | 'expired';
    medications: Array<{
      drugName: string;
      dosage: string;
      frequency: string;
      duration: string;
      instructions?: string;
    }>;
    diagnosis: string;
    doctorNotes?: string;
    pharmacyStatus: 'pending' | 'dispensed' | 'partially-dispensed';
  }>;
}

export const useDoctorData = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    todayAppointments: 0,
    patientsInQueue: 0,
    pendingLabResults: 0,
    activePrescriptions: 0,
    appointments: [],
    patientQueue: [],
    labResults: [],
    prescriptions: []
  });
  const [isLoading, setIsLoading] = useState(true);

  const mockData: DashboardData = {
    todayAppointments: 12,
    patientsInQueue: 5,
    pendingLabResults: 8,
    activePrescriptions: 23,
    appointments: [
      {
        id: '1',
        patientName: 'Sarah Johnson',
        patientAge: 34,
        patientGender: 'Female',
        appointmentTime: '09:00 AM',
        visitReason: 'Hypertension follow-up',
        status: 'completed',
        admissionType: 'OPD',
        priority: 'normal',
        patientPhone: '+1-555-0123',
        lastVisit: '2024-11-15'
      },
      {
        id: '2',
        patientName: 'Michael Chen',
        patientAge: 45,
        patientGender: 'Male',
        appointmentTime: '09:30 AM',
        visitReason: 'Asthma exacerbation',
        status: 'in-progress',
        admissionType: 'OPD',
        priority: 'urgent',
        patientPhone: '+1-555-0124',
        roomNumber: 'Room 201'
      },
      {
        id: '3',
        patientName: 'Emily Rodriguez',
        patientAge: 28,
        patientGender: 'Female',
        appointmentTime: '10:00 AM',
        visitReason: 'Chest pain',
        status: 'waiting',
        admissionType: 'OPD',
        priority: 'emergency',
        patientPhone: '+1-555-0125'
      },
      {
        id: '4',
        patientName: 'David Wilson',
        patientAge: 52,
        patientGender: 'Male',
        appointmentTime: '10:30 AM',
        visitReason: 'Diabetes check-up',
        status: 'waiting',
        admissionType: 'OPD',
        priority: 'normal',
        patientPhone: '+1-555-0126',
        lastVisit: '2024-09-20'
      },
      {
        id: '5',
        patientName: 'Lisa Thompson',
        patientAge: 39,
        patientGender: 'Female',
        appointmentTime: '11:00 AM',
        visitReason: 'Annual physical',
        status: 'waiting',
        admissionType: 'OPD',
        priority: 'normal',
        patientPhone: '+1-555-0127'
      }
    ],
    patientQueue: [
      {
        id: '1',
        patientName: 'Emily Rodriguez',
        patientAge: 28,
        patientGender: 'Female',
        waitingTime: '15 min',
        priority: 'emergency',
        visitReason: 'Chest pain',
        queueNumber: 1,
        estimatedTime: '5 min',
        vitalSigns: {
          temperature: '98.6°F',
          bloodPressure: '140/90',
          heartRate: '95 bpm'
        }
      },
      {
        id: '2',
        patientName: 'David Wilson',
        patientAge: 52,
        patientGender: 'Male',
        waitingTime: '8 min',
        priority: 'normal',
        visitReason: 'Diabetes check-up',
        queueNumber: 2,
        estimatedTime: '15 min',
        vitalSigns: {
          temperature: '98.2°F',
          bloodPressure: '130/85',
          heartRate: '78 bpm'
        }
      },
      {
        id: '3',
        patientName: 'Lisa Thompson',
        patientAge: 39,
        patientGender: 'Female',
        waitingTime: '3 min',
        priority: 'normal',
        visitReason: 'Annual physical',
        queueNumber: 3,
        estimatedTime: '25 min'
      },
      {
        id: '4',
        patientName: 'Robert Brown',
        patientAge: 67,
        patientGender: 'Male',
        waitingTime: '12 min',
        priority: 'urgent',
        visitReason: 'Shortness of breath',
        queueNumber: 4,
        estimatedTime: '10 min',
        vitalSigns: {
          temperature: '99.1°F',
          bloodPressure: '150/95',
          heartRate: '88 bpm'
        }
      },
      {
        id: '5',
        patientName: 'Maria Garcia',
        patientAge: 31,
        patientGender: 'Female',
        waitingTime: '5 min',
        priority: 'normal',
        visitReason: 'Skin rash',
        queueNumber: 5,
        estimatedTime: '30 min'
      }
    ],
    labResults: [
      {
        id: '1',
        patientName: 'Sarah Johnson',
        patientAge: 34,
        testType: 'HbA1c Test',
        testDate: '2024-12-23',
        status: 'completed',
        urgency: 'routine',
        requestedBy: 'Dr. Smith',
        results: [
          {
            parameter: 'HbA1c',
            value: '6.8%',
            normalRange: '<7.0%',
            status: 'normal'
          },
          {
            parameter: 'Glucose',
            value: '145 mg/dL',
            normalRange: '70-140 mg/dL',
            status: 'high'
          }
        ]
      },
      {
        id: '2',
        patientName: 'Michael Chen',
        patientAge: 45,
        testType: 'Complete Blood Count',
        testDate: '2024-12-22',
        status: 'abnormal',
        urgency: 'urgent',
        requestedBy: 'Dr. Smith',
        results: [
          {
            parameter: 'White Blood Cells',
            value: '12,500/μL',
            normalRange: '4,000-11,000/μL',
            status: 'high'
          },
          {
            parameter: 'Hemoglobin',
            value: '14.2 g/dL',
            normalRange: '13.5-17.5 g/dL',
            status: 'normal'
          }
        ]
      },
      {
        id: '3',
        patientName: 'Emily Rodriguez',
        patientAge: 28,
        testType: 'Cardiac Enzymes',
        testDate: '2024-12-25',
        status: 'critical',
        urgency: 'stat',
        requestedBy: 'Dr. Smith',
        results: [
          {
            parameter: 'Troponin I',
            value: '2.5 ng/mL',
            normalRange: '<0.04 ng/mL',
            status: 'critical'
          },
          {
            parameter: 'CK-MB',
            value: '8.2 ng/mL',
            normalRange: '0-6.3 ng/mL',
            status: 'high'
          }
        ]
      },
      {
        id: '4',
        patientName: 'David Wilson',
        patientAge: 52,
        testType: 'Lipid Panel',
        testDate: '2024-12-24',
        status: 'pending',
        urgency: 'routine',
        requestedBy: 'Dr. Smith'
      },
      {
        id: '5',
        patientName: 'Lisa Thompson',
        patientAge: 39,
        testType: 'Thyroid Function',
        testDate: '2024-12-23',
        status: 'completed',
        urgency: 'routine',
        requestedBy: 'Dr. Smith',
        results: [
          {
            parameter: 'TSH',
            value: '2.1 mIU/L',
            normalRange: '0.4-4.0 mIU/L',
            status: 'normal'
          },
          {
            parameter: 'Free T4',
            value: '1.3 ng/dL',
            normalRange: '0.8-1.8 ng/dL',
            status: 'normal'
          }
        ]
      }
    ],
    prescriptions: [
      {
        id: '1',
        patientName: 'Sarah Johnson',
        patientAge: 34,
        prescriptionDate: '2024-12-20',
        status: 'active',
        diagnosis: 'Hypertension, Type 2 Diabetes',
        pharmacyStatus: 'dispensed',
        medications: [
          {
            drugName: 'Lisinopril',
            dosage: '10mg',
            frequency: 'Once daily',
            duration: '30 days',
            instructions: 'Take in the morning'
          },
          {
            drugName: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily',
            duration: '30 days',
            instructions: 'Take with meals'
          }
        ],
        doctorNotes: 'Monitor blood pressure and glucose levels'
      },
      {
        id: '2',
        patientName: 'Michael Chen',
        patientAge: 45,
        prescriptionDate: '2024-12-22',
        status: 'active',
        diagnosis: 'Asthma exacerbation',
        pharmacyStatus: 'pending',
        medications: [
          {
            drugName: 'Albuterol Inhaler',
            dosage: '90mcg',
            frequency: 'As needed',
            duration: '30 days',
            instructions: 'Use for shortness of breath'
          },
          {
            drugName: 'Prednisone',
            dosage: '20mg',
            frequency: 'Once daily',
            duration: '5 days',
            instructions: 'Take with food'
          }
        ]
      },
      {
        id: '3',
        patientName: 'David Wilson',
        patientAge: 52,
        prescriptionDate: '2024-12-15',
        status: 'completed',
        diagnosis: 'Type 2 Diabetes',
        pharmacyStatus: 'dispensed',
        medications: [
          {
            drugName: 'Metformin',
            dosage: '1000mg',
            frequency: 'Twice daily',
            duration: '30 days',
            instructions: 'Take with breakfast and dinner'
          }
        ]
      }
    ]
  };

  const fetchData = async () => {
    setIsLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    setDashboardData(mockData);
    setIsLoading(false);
  };

  const refreshData = () => {
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    dashboardData,
    isLoading,
    refreshData
  };
};