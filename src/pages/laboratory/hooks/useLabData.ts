import { useState, useEffect } from 'react';
import { LabDashboardData, TestRequest, TestResult, Equipment, QualityControl } from '../types';

export const useLabData = () => {
  const [dashboardData, setDashboardData] = useState<LabDashboardData>({
    pendingTests: 0,
    inProgressTests: 0,
    completedTests: 0,
    urgentTests: 0,
    criticalResults: 0,
    equipmentIssues: 0,
    testRequests: [],
    testResults: [],
    equipment: [],
    qualityControls: [],
    todayStats: {
      totalRequests: 0,
      completedToday: 0,
      pendingCollection: 0,
      criticalResults: 0,
      averageProcessingTime: '0 min',
      equipmentUtilization: '0%'
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  const mockData: LabDashboardData = {
    pendingTests: 24,
    inProgressTests: 8,
    completedTests: 45,
    urgentTests: 6,
    criticalResults: 3,
    equipmentIssues: 1,
    testRequests: [
      {
        id: 'TR001',
        patientId: 'P001',
        patientName: 'John Smith',
        patientAge: 45,
        patientGender: 'Male',
        patientPhone: '+1-555-0101',
        doctorId: 'D001',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        requestDate: '2024-12-26',
        requestTime: '08:30',
        testType: 'Complete Blood Count (CBC)',
        testCategory: 'Blood Test',
        priority: 'Routine',
        status: 'Pending',
        specimenType: 'Blood',
        specimenCollected: false,
        instructions: 'Fasting required - 12 hours',
        clinicalInfo: 'Routine checkup, patient reports fatigue',
        estimatedTime: '2 hours'
      },
      {
        id: 'TR002',
        patientId: 'P002',
        patientName: 'Sarah Johnson',
        patientAge: 32,
        patientGender: 'Female',
        patientPhone: '+1-555-0103',
        doctorId: 'D002',
        doctorName: 'Dr. Michael Brown',
        department: 'Cardiology',
        requestDate: '2024-12-26',
        requestTime: '09:15',
        testType: 'Lipid Panel',
        testCategory: 'Chemistry',
        priority: 'Normal',
        status: 'In Progress',
        specimenType: 'Blood',
        specimenCollected: true,
        collectionDate: '2024-12-26',
        collectionTime: '09:30',
        instructions: 'Fasting 12 hours required',
        clinicalInfo: 'Cardiovascular risk assessment',
        estimatedTime: '3 hours'
      },
      {
        id: 'TR003',
        patientId: 'P003',
        patientName: 'Michael Brown',
        patientAge: 28,
        patientGender: 'Male',
        patientPhone: '+1-555-0105',
        doctorId: 'D003',
        doctorName: 'Dr. Emily Davis',
        department: 'Emergency',
        requestDate: '2024-12-26',
        requestTime: '10:45',
        testType: 'Troponin I',
        testCategory: 'Blood Test',
        priority: 'STAT',
        status: 'Pending',
        specimenType: 'Blood',
        specimenCollected: true,
        collectionDate: '2024-12-26',
        collectionTime: '10:50',
        instructions: 'STAT - Chest pain protocol',
        clinicalInfo: 'Acute chest pain, rule out MI',
        estimatedTime: '30 minutes'
      },
      {
        id: 'TR004',
        patientId: 'P004',
        patientName: 'Emily Davis',
        patientAge: 55,
        patientGender: 'Female',
        patientPhone: '+1-555-0107',
        doctorId: 'D001',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        requestDate: '2024-12-26',
        requestTime: '11:20',
        testType: 'Urinalysis',
        testCategory: 'Urine Test',
        priority: 'Normal',
        status: 'Completed',
        specimenType: 'Urine',
        specimenCollected: true,
        collectionDate: '2024-12-26',
        collectionTime: '11:25',
        instructions: 'Clean catch midstream',
        clinicalInfo: 'UTI symptoms',
        estimatedTime: '1 hour'
      },
      {
        id: 'TR005',
        patientId: 'P005',
        patientName: 'David Wilson',
        patientAge: 67,
        patientGender: 'Male',
        patientPhone: '+1-555-0109',
        doctorId: 'D004',
        doctorName: 'Dr. Lisa Anderson',
        department: 'Endocrinology',
        requestDate: '2024-12-26',
        requestTime: '12:00',
        testType: 'HbA1c',
        testCategory: 'Chemistry',
        priority: 'Urgent',
        status: 'In Progress',
        specimenType: 'Blood',
        specimenCollected: true,
        collectionDate: '2024-12-26',
        collectionTime: '12:15',
        instructions: 'No fasting required',
        clinicalInfo: 'Diabetes monitoring',
        estimatedTime: '2 hours'
      },
      {
        id: 'TR006',
        patientId: 'P006',
        patientName: 'Lisa Anderson',
        patientAge: 41,
        patientGender: 'Female',
        patientPhone: '+1-555-0111',
        doctorId: 'D002',
        doctorName: 'Dr. Michael Brown',
        department: 'Obstetrics',
        requestDate: '2024-12-26',
        requestTime: '13:30',
        testType: 'Pregnancy Test (Beta hCG)',
        testCategory: 'Blood Test',
        priority: 'Normal',
        status: 'Pending',
        specimenType: 'Blood',
        specimenCollected: false,
        instructions: 'No special preparation required',
        clinicalInfo: 'Suspected pregnancy',
        estimatedTime: '1 hour'
      }
    ],
    testResults: [
      {
        id: 'TR001',
        testRequestId: 'TR004',
        patientId: 'P004',
        patientName: 'Emily Davis',
        testType: 'Urinalysis',
        testCategory: 'Urine Test',
        results: [
          { parameter: 'Color', value: 'Yellow', unit: '', referenceRange: 'Yellow', status: 'Normal' },
          { parameter: 'Clarity', value: 'Clear', unit: '', referenceRange: 'Clear', status: 'Normal' },
          { parameter: 'Specific Gravity', value: '1.020', unit: '', referenceRange: '1.003-1.030', status: 'Normal' },
          { parameter: 'pH', value: '6.0', unit: '', referenceRange: '4.6-8.0', status: 'Normal' },
          { parameter: 'Protein', value: 'Negative', unit: '', referenceRange: 'Negative', status: 'Normal' },
          { parameter: 'Glucose', value: 'Negative', unit: '', referenceRange: 'Negative', status: 'Normal' },
          { parameter: 'Ketones', value: 'Negative', unit: '', referenceRange: 'Negative', status: 'Normal' },
          { parameter: 'Blood', value: 'Negative', unit: '', referenceRange: 'Negative', status: 'Normal' },
          { parameter: 'Nitrites', value: 'Positive', unit: '', referenceRange: 'Negative', status: 'High', flag: 'H' },
          { parameter: 'Leukocyte Esterase', value: 'Positive', unit: '', referenceRange: 'Negative', status: 'High', flag: 'H' }
        ],
        overallStatus: 'Abnormal',
        completedDate: '2024-12-26',
        completedTime: '12:30',
        technicianId: 'LT001',
        technicianName: 'Lab Tech 1',
        reportGenerated: true,
        reportUrl: '/reports/urinalysis-TR004.pdf',
        comments: 'Positive nitrites and leukocyte esterase suggest UTI',
        flagged: true,
        flagReason: 'Abnormal results - possible UTI'
      }
    ],
    equipment: [
      {
        id: 'EQ001',
        name: 'Hematology Analyzer',
        type: 'Blood Analysis',
        model: 'Sysmex XN-1000',
        serialNumber: 'SN123456',
        status: 'Available',
        location: 'Hematology Lab',
        lastMaintenance: '2024-12-20',
        nextMaintenance: '2025-01-20',
        calibrationDate: '2024-12-15',
        calibrationDue: '2025-01-15'
      },
      {
        id: 'EQ002',
        name: 'Chemistry Analyzer',
        type: 'Chemistry Analysis',
        model: 'Roche Cobas c311',
        serialNumber: 'SN789012',
        status: 'In Use',
        location: 'Chemistry Lab',
        lastMaintenance: '2024-12-18',
        nextMaintenance: '2025-01-18',
        calibrationDate: '2024-12-10',
        calibrationDue: '2025-01-10'
      },
      {
        id: 'EQ003',
        name: 'Urine Analyzer',
        type: 'Urinalysis',
        model: 'Siemens Clinitek Novus',
        serialNumber: 'SN345678',
        status: 'Available',
        location: 'Urinalysis Lab',
        lastMaintenance: '2024-12-22',
        nextMaintenance: '2025-01-22',
        calibrationDate: '2024-12-20',
        calibrationDue: '2025-01-20'
      },
      {
        id: 'EQ004',
        name: 'Microscope',
        type: 'Microscopy',
        model: 'Olympus CX23',
        serialNumber: 'SN901234',
        status: 'Maintenance',
        location: 'Microscopy Lab',
        lastMaintenance: '2024-12-25',
        nextMaintenance: '2025-01-25',
        calibrationDate: '2024-12-01',
        calibrationDue: '2025-01-01'
      }
    ],
    qualityControls: [
      {
        id: 'QC001',
        testType: 'Complete Blood Count',
        controlLevel: 'Level 1',
        expectedValue: '12.5 g/dL',
        actualValue: '12.3 g/dL',
        status: 'Pass',
        runDate: '2024-12-26',
        runTime: '08:00',
        technicianId: 'LT001',
        technicianName: 'Lab Tech 1'
      },
      {
        id: 'QC002',
        testType: 'Glucose',
        controlLevel: 'Level 2',
        expectedValue: '150 mg/dL',
        actualValue: '148 mg/dL',
        status: 'Pass',
        runDate: '2024-12-26',
        runTime: '08:30',
        technicianId: 'LT002',
        technicianName: 'Lab Tech 2'
      },
      {
        id: 'QC003',
        testType: 'Cholesterol',
        controlLevel: 'Level 1',
        expectedValue: '200 mg/dL',
        actualValue: '215 mg/dL',
        status: 'Warning',
        runDate: '2024-12-26',
        runTime: '09:00',
        technicianId: 'LT001',
        technicianName: 'Lab Tech 1',
        comments: 'Slightly outside acceptable range, rerun recommended'
      }
    ],
    todayStats: {
      totalRequests: 28,
      completedToday: 15,
      pendingCollection: 8,
      criticalResults: 3,
      averageProcessingTime: '2.5 hours',
      equipmentUtilization: '85%'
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