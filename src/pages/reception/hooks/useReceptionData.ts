import { useState, useEffect } from 'react';
import { ReceptionistDashboardData, Patient, Appointment, CheckInOut, Insurance, Doctor } from '../types';

export const useReceptionData = () => {
  const [dashboardData, setDashboardData] = useState<ReceptionistDashboardData>({
    todayAppointments: 0,
    checkedInPatients: 0,
    waitingPatients: 0,
    completedAppointments: 0,
    newRegistrations: 0,
    insuranceVerifications: 0,
    appointments: [],
    patients: [],
    checkInOuts: [],
    insuranceProviders: [],
    doctors: [],
    todayStats: {
      totalScheduled: 0,
      totalCheckedIn: 0,
      totalCompleted: 0,
      totalCancelled: 0,
      totalNoShows: 0,
      averageWaitTime: '0 min'
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  const mockData: ReceptionistDashboardData = {
    todayAppointments: 28,
    checkedInPatients: 12,
    waitingPatients: 8,
    completedAppointments: 15,
    newRegistrations: 5,
    insuranceVerifications: 3,
    patients: [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Smith',
        fullName: 'John Smith',
        dateOfBirth: '1985-03-15',
        age: 39,
        gender: 'Male',
        phone: '+1-555-0101',
        email: 'john.smith@email.com',
        address: '123 Main St, Springfield, IL 62701',
        emergencyContact: {
          name: 'Jane Smith',
          phone: '+1-555-0102',
          relationship: 'Spouse'
        },
        insurance: {
          provider: 'Blue Cross Blue Shield',
          policyNumber: 'BCBS123456789',
          groupNumber: 'GRP001',
          status: 'Active',
          copay: '$25'
        },
        registrationDate: '2024-01-15',
        lastVisit: '2024-11-20',
        status: 'Active',
        medicalRecordNumber: 'MRN001234'
      },
      {
        id: '2',
        firstName: 'Sarah',
        lastName: 'Johnson',
        fullName: 'Sarah Johnson',
        dateOfBirth: '1992-07-22',
        age: 32,
        gender: 'Female',
        phone: '+1-555-0103',
        email: 'sarah.johnson@email.com',
        address: '456 Oak Ave, Springfield, IL 62702',
        emergencyContact: {
          name: 'Michael Johnson',
          phone: '+1-555-0104',
          relationship: 'Husband'
        },
        insurance: {
          provider: 'Aetna',
          policyNumber: 'AET987654321',
          status: 'Active',
          copay: '$30'
        },
        registrationDate: '2024-02-10',
        lastVisit: '2024-12-20',
        status: 'Active',
        medicalRecordNumber: 'MRN001235'
      },
      {
        id: '3',
        firstName: 'Michael',
        lastName: 'Brown',
        fullName: 'Michael Brown',
        dateOfBirth: '1978-11-08',
        age: 46,
        gender: 'Male',
        phone: '+1-555-0105',
        email: 'michael.brown@email.com',
        address: '789 Pine St, Springfield, IL 62703',
        emergencyContact: {
          name: 'Lisa Brown',
          phone: '+1-555-0106',
          relationship: 'Wife'
        },
        insurance: {
          provider: 'Cigna',
          policyNumber: 'CIG456789123',
          status: 'Pending',
          copay: '$20'
        },
        registrationDate: '2024-03-05',
        lastVisit: '2024-12-18',
        status: 'Active',
        medicalRecordNumber: 'MRN001236'
      },
      {
        id: '4',
        firstName: 'Emily',
        lastName: 'Davis',
        fullName: 'Emily Davis',
        dateOfBirth: '1995-05-12',
        age: 29,
        gender: 'Female',
        phone: '+1-555-0107',
        email: 'emily.davis@email.com',
        address: '321 Elm St, Springfield, IL 62704',
        emergencyContact: {
          name: 'Robert Davis',
          phone: '+1-555-0108',
          relationship: 'Father'
        },
        insurance: {
          provider: 'UnitedHealthcare',
          policyNumber: 'UHC789123456',
          status: 'Active',
          copay: '$35'
        },
        registrationDate: '2024-04-12',
        status: 'Active',
        medicalRecordNumber: 'MRN001237'
      },
      {
        id: '5',
        firstName: 'David',
        lastName: 'Wilson',
        fullName: 'David Wilson',
        dateOfBirth: '1960-09-30',
        age: 64,
        gender: 'Male',
        phone: '+1-555-0109',
        address: '654 Maple Dr, Springfield, IL 62705',
        emergencyContact: {
          name: 'Mary Wilson',
          phone: '+1-555-0110',
          relationship: 'Wife'
        },
        insurance: {
          provider: 'Medicare',
          policyNumber: 'MED123456789',
          status: 'Active',
          copay: '$15'
        },
        registrationDate: '2024-05-20',
        lastVisit: '2024-12-15',
        status: 'Active',
        medicalRecordNumber: 'MRN001238'
      }
    ],
    appointments: [
      {
        id: '1',
        patientId: '1',
        patientName: 'John Smith',
        patientPhone: '+1-555-0101',
        doctorId: 'doc1',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        appointmentDate: '2024-12-26',
        appointmentTime: '09:00',
        duration: 30,
        type: 'Consultation',
        status: 'Checked-in',
        priority: 'Normal',
        reason: 'Annual physical examination',
        insuranceVerified: true,
        copayCollected: true,
        copayAmount: '$25'
      },
      {
        id: '2',
        patientId: '2',
        patientName: 'Sarah Johnson',
        patientPhone: '+1-555-0103',
        doctorId: 'doc2',
        doctorName: 'Dr. Michael Brown',
        department: 'Cardiology',
        appointmentDate: '2024-12-26',
        appointmentTime: '09:30',
        duration: 45,
        type: 'Follow-up',
        status: 'Scheduled',
        priority: 'Normal',
        reason: 'Hypertension follow-up',
        insuranceVerified: true,
        copayCollected: false,
        copayAmount: '$30'
      },
      {
        id: '3',
        patientId: '3',
        patientName: 'Michael Brown',
        patientPhone: '+1-555-0105',
        doctorId: 'doc3',
        doctorName: 'Dr. Emily Davis',
        department: 'Orthopedics',
        appointmentDate: '2024-12-26',
        appointmentTime: '10:00',
        duration: 60,
        type: 'Consultation',
        status: 'Confirmed',
        priority: 'Urgent',
        reason: 'Knee pain evaluation',
        insuranceVerified: false,
        copayCollected: false,
        copayAmount: '$20'
      },
      {
        id: '4',
        patientId: '4',
        patientName: 'Emily Davis',
        patientPhone: '+1-555-0107',
        doctorId: 'doc4',
        doctorName: 'Dr. David Wilson',
        department: 'Dermatology',
        appointmentDate: '2024-12-26',
        appointmentTime: '10:30',
        duration: 30,
        type: 'Procedure',
        status: 'Scheduled',
        priority: 'Normal',
        reason: 'Mole removal',
        insuranceVerified: true,
        copayCollected: false,
        copayAmount: '$35'
      },
      {
        id: '5',
        patientId: '5',
        patientName: 'David Wilson',
        patientPhone: '+1-555-0109',
        doctorId: 'doc1',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        appointmentDate: '2024-12-26',
        appointmentTime: '11:00',
        duration: 30,
        type: 'Follow-up',
        status: 'In-progress',
        priority: 'Normal',
        reason: 'Diabetes management',
        insuranceVerified: true,
        copayCollected: true,
        copayAmount: '$15'
      },
      {
        id: '6',
        patientId: '1',
        patientName: 'John Smith',
        patientPhone: '+1-555-0101',
        doctorId: 'doc5',
        doctorName: 'Dr. Lisa Anderson',
        department: 'Emergency',
        appointmentDate: '2024-12-26',
        appointmentTime: '11:30',
        duration: 20,
        type: 'Emergency',
        status: 'Scheduled',
        priority: 'Emergency',
        reason: 'Chest pain',
        insuranceVerified: true,
        copayCollected: false,
        copayAmount: '$25'
      }
    ],
    checkInOuts: [
      {
        id: '1',
        patientId: '1',
        patientName: 'John Smith',
        appointmentId: '1',
        checkInTime: '08:55',
        status: 'Called',
        waitingTime: '25 min',
        roomNumber: 'Room 101'
      },
      {
        id: '2',
        patientId: '5',
        patientName: 'David Wilson',
        appointmentId: '5',
        checkInTime: '10:45',
        status: 'In-session',
        waitingTime: '15 min',
        roomNumber: 'Room 103'
      },
      {
        id: '3',
        patientId: '2',
        patientName: 'Sarah Johnson',
        appointmentId: '2',
        status: 'Waiting'
      }
    ],
    insuranceProviders: [
      {
        id: '1',
        provider: 'Blue Cross Blue Shield',
        name: 'BCBS Illinois',
        phone: '+1-800-555-0001',
        website: 'www.bcbsil.com',
        acceptedPlans: ['PPO', 'HMO', 'EPO'],
        copayRequired: true,
        preAuthRequired: false,
        status: 'Active'
      },
      {
        id: '2',
        provider: 'Aetna',
        name: 'Aetna Better Health',
        phone: '+1-800-555-0002',
        website: 'www.aetna.com',
        acceptedPlans: ['PPO', 'HMO'],
        copayRequired: true,
        preAuthRequired: true,
        status: 'Active'
      },
      {
        id: '3',
        provider: 'Cigna',
        name: 'Cigna Healthcare',
        phone: '+1-800-555-0003',
        website: 'www.cigna.com',
        acceptedPlans: ['PPO', 'EPO'],
        copayRequired: true,
        preAuthRequired: false,
        status: 'Active'
      },
      {
        id: '4',
        provider: 'UnitedHealthcare',
        name: 'UnitedHealthcare',
        phone: '+1-800-555-0004',
        website: 'www.uhc.com',
        acceptedPlans: ['PPO', 'HMO', 'EPO', 'POS'],
        copayRequired: true,
        preAuthRequired: true,
        status: 'Active'
      },
      {
        id: '5',
        provider: 'Medicare',
        name: 'Medicare',
        phone: '+1-800-555-0005',
        website: 'www.medicare.gov',
        acceptedPlans: ['Original Medicare', 'Medicare Advantage'],
        copayRequired: true,
        preAuthRequired: false,
        status: 'Active'
      }
    ],
    doctors: [
      {
        id: 'doc1',
        name: 'Dr. Sarah Johnson',
        specialization: 'Internal Medicine',
        department: 'Internal Medicine',
        phone: '+1-555-0201',
        email: 'sarah.johnson@hospital.com',
        schedule: {
          'Monday': { start: '08:00', end: '17:00', slots: 18 },
          'Tuesday': { start: '08:00', end: '17:00', slots: 18 },
          'Wednesday': { start: '08:00', end: '17:00', slots: 18 },
          'Thursday': { start: '08:00', end: '17:00', slots: 18 },
          'Friday': { start: '08:00', end: '15:00', slots: 14 }
        },
        availability: 'Available'
      },
      {
        id: 'doc2',
        name: 'Dr. Michael Brown',
        specialization: 'Cardiology',
        department: 'Cardiology',
        phone: '+1-555-0202',
        email: 'michael.brown@hospital.com',
        schedule: {
          'Monday': { start: '09:00', end: '16:00', slots: 14 },
          'Tuesday': { start: '09:00', end: '16:00', slots: 14 },
          'Wednesday': { start: '09:00', end: '16:00', slots: 14 },
          'Thursday': { start: '09:00', end: '16:00', slots: 14 }
        },
        availability: 'Busy'
      },
      {
        id: 'doc3',
        name: 'Dr. Emily Davis',
        specialization: 'Orthopedics',
        department: 'Orthopedics',
        phone: '+1-555-0203',
        email: 'emily.davis@hospital.com',
        schedule: {
          'Monday': { start: '07:00', end: '15:00', slots: 16 },
          'Tuesday': { start: '07:00', end: '15:00', slots: 16 },
          'Wednesday': { start: '07:00', end: '15:00', slots: 16 },
          'Friday': { start: '07:00', end: '15:00', slots: 16 }
        },
        availability: 'Available'
      },
      {
        id: 'doc4',
        name: 'Dr. David Wilson',
        specialization: 'Dermatology',
        department: 'Dermatology',
        phone: '+1-555-0204',
        email: 'david.wilson@hospital.com',
        schedule: {
          'Tuesday': { start: '10:00', end: '18:00', slots: 16 },
          'Wednesday': { start: '10:00', end: '18:00', slots: 16 },
          'Thursday': { start: '10:00', end: '18:00', slots: 16 },
          'Friday': { start: '10:00', end: '16:00', slots: 12 }
        },
        availability: 'Available'
      },
      {
        id: 'doc5',
        name: 'Dr. Lisa Anderson',
        specialization: 'Emergency Medicine',
        department: 'Emergency',
        phone: '+1-555-0205',
        email: 'lisa.anderson@hospital.com',
        schedule: {
          'Monday': { start: '00:00', end: '23:59', slots: 48 },
          'Tuesday': { start: '00:00', end: '23:59', slots: 48 },
          'Wednesday': { start: '00:00', end: '23:59', slots: 48 },
          'Thursday': { start: '00:00', end: '23:59', slots: 48 },
          'Friday': { start: '00:00', end: '23:59', slots: 48 },
          'Saturday': { start: '00:00', end: '23:59', slots: 48 },
          'Sunday': { start: '00:00', end: '23:59', slots: 48 }
        },
        availability: 'Available'
      }
    ],
    todayStats: {
      totalScheduled: 28,
      totalCheckedIn: 12,
      totalCompleted: 15,
      totalCancelled: 2,
      totalNoShows: 1,
      averageWaitTime: '18 min'
    }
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