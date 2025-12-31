import { useState, useEffect } from 'react';
import { NurseDashboardData, Patient, Ward, Alert } from '../types';

export const useNurseData = () => {
  const [dashboardData, setDashboardData] = useState<NurseDashboardData>({
    totalPatients: 0,
    criticalPatients: 0,
    medicationsDue: 0,
    activeAlerts: 0,
    patients: [],
    wards: [],
    alerts: [],
    todayAdmissions: 0,
    todayDischarges: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  const mockData: NurseDashboardData = {
    totalPatients: 24,
    criticalPatients: 3,
    medicationsDue: 8,
    activeAlerts: 5,
    todayAdmissions: 4,
    todayDischarges: 2,
    patients: [
      {
        id: '1',
        name: 'Sarah Johnson',
        age: 45,
        gender: 'Female',
        roomNumber: '201A',
        bedNumber: 'Bed 1',
        ward: 'ICU',
        admissionDate: '2024-12-20',
        condition: 'Critical',
        diagnosis: 'Acute Myocardial Infarction',
        assignedDoctor: 'Dr. Smith',
        lastVitalsTime: '2 hours ago',
        vitals: {
          temperature: '101.2°F',
          bloodPressure: '160/95',
          heartRate: '110 bpm',
          oxygenSaturation: '92%',
          respiratoryRate: '22/min',
          painLevel: 7
        },
        medications: [
          {
            name: 'Aspirin',
            dosage: '325mg',
            frequency: 'Once daily',
            nextDue: '2:00 PM',
            status: 'Due'
          },
          {
            name: 'Metoprolol',
            dosage: '50mg',
            frequency: 'Twice daily',
            nextDue: '6:00 PM',
            status: 'Given'
          }
        ],
        alerts: [
          {
            type: 'Critical Vitals',
            message: 'High blood pressure detected',
            time: '10 minutes ago',
            priority: 'High'
          }
        ]
      },
      {
        id: '2',
        name: 'Michael Chen',
        age: 32,
        gender: 'Male',
        roomNumber: '105B',
        bedNumber: 'Bed 2',
        ward: 'General',
        admissionDate: '2024-12-22',
        condition: 'Stable',
        diagnosis: 'Pneumonia',
        assignedDoctor: 'Dr. Wilson',
        lastVitalsTime: '1 hour ago',
        vitals: {
          temperature: '99.8°F',
          bloodPressure: '125/80',
          heartRate: '85 bpm',
          oxygenSaturation: '96%',
          respiratoryRate: '18/min',
          painLevel: 3
        },
        medications: [
          {
            name: 'Amoxicillin',
            dosage: '500mg',
            frequency: 'Three times daily',
            nextDue: '1:00 PM',
            status: 'Overdue'
          },
          {
            name: 'Ibuprofen',
            dosage: '400mg',
            frequency: 'As needed',
            nextDue: '4:00 PM',
            status: 'Due'
          }
        ],
        alerts: [
          {
            type: 'Medication Due',
            message: 'Amoxicillin overdue by 30 minutes',
            time: '30 minutes ago',
            priority: 'Medium'
          }
        ]
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        age: 28,
        gender: 'Female',
        roomNumber: '302C',
        bedNumber: 'Bed 1',
        ward: 'Maternity',
        admissionDate: '2024-12-24',
        condition: 'Improving',
        diagnosis: 'Post-delivery care',
        assignedDoctor: 'Dr. Brown',
        lastVitalsTime: '30 minutes ago',
        vitals: {
          temperature: '98.6°F',
          bloodPressure: '118/75',
          heartRate: '72 bpm',
          oxygenSaturation: '98%',
          respiratoryRate: '16/min',
          painLevel: 2
        },
        medications: [
          {
            name: 'Iron supplement',
            dosage: '65mg',
            frequency: 'Once daily',
            nextDue: '8:00 AM',
            status: 'Given'
          }
        ],
        alerts: []
      },
      {
        id: '4',
        name: 'Robert Wilson',
        age: 67,
        gender: 'Male',
        roomNumber: '201B',
        bedNumber: 'Bed 2',
        ward: 'ICU',
        admissionDate: '2024-12-21',
        condition: 'Critical',
        diagnosis: 'Sepsis',
        assignedDoctor: 'Dr. Smith',
        lastVitalsTime: '15 minutes ago',
        vitals: {
          temperature: '103.1°F',
          bloodPressure: '90/60',
          heartRate: '125 bpm',
          oxygenSaturation: '89%',
          respiratoryRate: '28/min',
          painLevel: 8
        },
        medications: [
          {
            name: 'Vancomycin',
            dosage: '1g',
            frequency: 'Every 12 hours',
            nextDue: '3:00 PM',
            status: 'Due'
          },
          {
            name: 'Norepinephrine',
            dosage: '0.1 mcg/kg/min',
            frequency: 'Continuous',
            nextDue: 'Ongoing',
            status: 'Given'
          }
        ],
        alerts: [
          {
            type: 'Critical Vitals',
            message: 'Low oxygen saturation and hypotension',
            time: '5 minutes ago',
            priority: 'High'
          },
          {
            type: 'Doctor Request',
            message: 'Dr. Smith requests immediate assessment',
            time: '10 minutes ago',
            priority: 'High'
          }
        ]
      },
      {
        id: '5',
        name: 'Lisa Thompson',
        age: 39,
        gender: 'Female',
        roomNumber: '108A',
        bedNumber: 'Bed 1',
        ward: 'General',
        admissionDate: '2024-12-23',
        condition: 'Stable',
        diagnosis: 'Appendectomy recovery',
        assignedDoctor: 'Dr. Johnson',
        lastVitalsTime: '45 minutes ago',
        vitals: {
          temperature: '98.9°F',
          bloodPressure: '120/78',
          heartRate: '78 bpm',
          oxygenSaturation: '97%',
          respiratoryRate: '16/min',
          painLevel: 4
        },
        medications: [
          {
            name: 'Morphine',
            dosage: '2mg',
            frequency: 'Every 4 hours as needed',
            nextDue: '2:30 PM',
            status: 'Due'
          },
          {
            name: 'Cefazolin',
            dosage: '1g',
            frequency: 'Every 8 hours',
            nextDue: '6:00 PM',
            status: 'Given'
          }
        ],
        alerts: []
      }
    ],
    wards: [
      {
        id: '1',
        name: 'ICU',
        totalBeds: 12,
        occupiedBeds: 8,
        availableBeds: 4,
        patients: []
      },
      {
        id: '2',
        name: 'General Ward',
        totalBeds: 20,
        occupiedBeds: 15,
        availableBeds: 5,
        patients: []
      },
      {
        id: '3',
        name: 'Maternity',
        totalBeds: 8,
        occupiedBeds: 6,
        availableBeds: 2,
        patients: []
      },
      {
        id: '4',
        name: 'Pediatrics',
        totalBeds: 10,
        occupiedBeds: 4,
        availableBeds: 6,
        patients: []
      },
      {
        id: '5',
        name: 'Emergency',
        totalBeds: 6,
        occupiedBeds: 3,
        availableBeds: 3,
        patients: []
      }
    ],
    alerts: [
      {
        id: '1',
        patientId: '1',
        patientName: 'Sarah Johnson',
        type: 'Critical Vitals',
        message: 'High blood pressure detected - 160/95',
        time: '10 minutes ago',
        priority: 'High',
        acknowledged: false,
        roomNumber: '201A'
      },
      {
        id: '2',
        patientId: '4',
        patientName: 'Robert Wilson',
        type: 'Critical Vitals',
        message: 'Low oxygen saturation - 89%',
        time: '5 minutes ago',
        priority: 'High',
        acknowledged: false,
        roomNumber: '201B'
      },
      {
        id: '3',
        patientId: '2',
        patientName: 'Michael Chen',
        type: 'Medication Due',
        message: 'Amoxicillin overdue by 30 minutes',
        time: '30 minutes ago',
        priority: 'Medium',
        acknowledged: false,
        roomNumber: '105B'
      },
      {
        id: '4',
        patientId: '4',
        patientName: 'Robert Wilson',
        type: 'Doctor Request',
        message: 'Dr. Smith requests immediate assessment',
        time: '10 minutes ago',
        priority: 'High',
        acknowledged: false,
        roomNumber: '201B'
      },
      {
        id: '5',
        patientId: '5',
        patientName: 'Lisa Thompson',
        type: 'Medication Due',
        message: 'Pain medication due in 15 minutes',
        time: '5 minutes ago',
        priority: 'Low',
        acknowledged: true,
        roomNumber: '108A'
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