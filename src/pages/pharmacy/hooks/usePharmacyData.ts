import { useState, useEffect } from 'react';
import { PharmacyDashboardData, Prescription, Drug, StockMovement, ExpiryAlert, LowStockAlert } from '../types';

export const usePharmacyData = () => {
  const [dashboardData, setDashboardData] = useState<PharmacyDashboardData>({
    pendingPrescriptions: 0,
    approvedPrescriptions: 0,
    dispensedToday: 0,
    lowStockItems: 0,
    expiringDrugs: 0,
    totalDrugs: 0,
    prescriptions: [],
    drugs: [],
    stockMovements: [],
    expiryAlerts: [],
    lowStockAlerts: [],
    todayStats: {
      totalPrescriptions: 0,
      dispensedPrescriptions: 0,
      rejectedPrescriptions: 0,
      totalRevenue: 0,
      averageProcessingTime: '0 min',
      mostDispensedDrug: ''
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  const mockData: PharmacyDashboardData = {
    pendingPrescriptions: 12,
    approvedPrescriptions: 8,
    dispensedToday: 25,
    lowStockItems: 5,
    expiringDrugs: 3,
    totalDrugs: 450,
    prescriptions: [
      {
        id: 'RX001',
        patientId: 'P001',
        patientName: 'John Smith',
        patientAge: 45,
        patientGender: 'Male',
        patientPhone: '+1-555-0101',
        patientAllergies: ['Penicillin', 'Sulfa'],
        doctorId: 'D001',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        prescriptionDate: '2024-12-26',
        prescriptionTime: '09:30',
        medications: [
          {
            id: 'M001',
            drugId: 'D001',
            drugName: 'Amoxicillin',
            genericName: 'Amoxicillin',
            strength: '500mg',
            dosageForm: 'Capsule',
            quantity: 21,
            unit: 'capsules',
            dosage: '500mg',
            frequency: 'Three times daily',
            duration: '7 days',
            instructions: 'Take with food',
            route: 'Oral',
            cost: 15.75,
            dispensed: false
          },
          {
            id: 'M002',
            drugId: 'D002',
            drugName: 'Ibuprofen',
            genericName: 'Ibuprofen',
            strength: '400mg',
            dosageForm: 'Tablet',
            quantity: 20,
            unit: 'tablets',
            dosage: '400mg',
            frequency: 'Twice daily as needed',
            duration: '5 days',
            instructions: 'Take with food to avoid stomach upset',
            route: 'Oral',
            cost: 8.50,
            dispensed: false
          }
        ],
        status: 'Pending',
        priority: 'Normal',
        notes: 'Patient has history of gastritis',
        totalCost: 24.25,
        insuranceCovered: true,
        patientType: 'Outpatient'
      },
      {
        id: 'RX002',
        patientId: 'P002',
        patientName: 'Sarah Johnson',
        patientAge: 32,
        patientGender: 'Female',
        patientPhone: '+1-555-0103',
        doctorId: 'D002',
        doctorName: 'Dr. Michael Brown',
        department: 'Cardiology',
        prescriptionDate: '2024-12-26',
        prescriptionTime: '10:15',
        medications: [
          {
            id: 'M003',
            drugId: 'D003',
            drugName: 'Atorvastatin',
            genericName: 'Atorvastatin',
            strength: '20mg',
            dosageForm: 'Tablet',
            quantity: 30,
            unit: 'tablets',
            dosage: '20mg',
            frequency: 'Once daily',
            duration: '30 days',
            instructions: 'Take in the evening',
            route: 'Oral',
            cost: 45.00,
            dispensed: false
          }
        ],
        status: 'Approved',
        priority: 'Normal',
        verifiedBy: 'Pharmacist 1',
        verifiedDate: '2024-12-26',
        totalCost: 45.00,
        insuranceCovered: true,
        patientType: 'Outpatient'
      },
      {
        id: 'RX003',
        patientId: 'P003',
        patientName: 'Michael Brown',
        patientAge: 28,
        patientGender: 'Male',
        patientPhone: '+1-555-0105',
        doctorId: 'D003',
        doctorName: 'Dr. Emily Davis',
        department: 'Emergency',
        prescriptionDate: '2024-12-26',
        prescriptionTime: '11:45',
        medications: [
          {
            id: 'M004',
            drugId: 'D004',
            drugName: 'Morphine',
            genericName: 'Morphine Sulfate',
            strength: '10mg',
            dosageForm: 'Injection',
            quantity: 5,
            unit: 'vials',
            dosage: '10mg',
            frequency: 'Every 4 hours as needed',
            duration: '24 hours',
            instructions: 'For severe pain only',
            route: 'IV',
            cost: 75.00,
            dispensed: true,
            dispensedQuantity: 5,
            batchNumber: 'MOR2024001',
            expiryDate: '2025-06-15'
          }
        ],
        status: 'Dispensed',
        priority: 'Emergency',
        verifiedBy: 'Pharmacist 1',
        verifiedDate: '2024-12-26',
        dispensedBy: 'Pharmacist 1',
        dispensedDate: '2024-12-26',
        dispensedTime: '12:00',
        totalCost: 75.00,
        patientType: 'Inpatient'
      },
      {
        id: 'RX004',
        patientId: 'P004',
        patientName: 'Emily Davis',
        patientAge: 55,
        patientGender: 'Female',
        patientPhone: '+1-555-0107',
        patientAllergies: ['Aspirin'],
        doctorId: 'D001',
        doctorName: 'Dr. Sarah Johnson',
        department: 'Internal Medicine',
        prescriptionDate: '2024-12-26',
        prescriptionTime: '13:20',
        medications: [
          {
            id: 'M005',
            drugId: 'D005',
            drugName: 'Metformin',
            genericName: 'Metformin HCl',
            strength: '500mg',
            dosageForm: 'Tablet',
            quantity: 60,
            unit: 'tablets',
            dosage: '500mg',
            frequency: 'Twice daily',
            duration: '30 days',
            instructions: 'Take with meals',
            route: 'Oral',
            cost: 12.00,
            dispensed: false
          },
          {
            id: 'M006',
            drugId: 'D006',
            drugName: 'Lisinopril',
            genericName: 'Lisinopril',
            strength: '10mg',
            dosageForm: 'Tablet',
            quantity: 30,
            unit: 'tablets',
            dosage: '10mg',
            frequency: 'Once daily',
            duration: '30 days',
            instructions: 'Take in the morning',
            route: 'Oral',
            cost: 18.50,
            dispensed: false
          }
        ],
        status: 'Needs Clarification',
        priority: 'Normal',
        notes: 'Patient allergic to aspirin - check for interactions',
        pharmacistNotes: 'Need to verify dosage with prescribing physician',
        totalCost: 30.50,
        insuranceCovered: true,
        patientType: 'Outpatient'
      }
    ],
    drugs: [
      {
        id: 'D001',
        name: 'Amoxicillin 500mg Capsules',
        genericName: 'Amoxicillin',
        brandName: 'Amoxil',
        category: 'Antibiotics',
        therapeuticClass: 'Penicillin Antibiotics',
        strength: '500mg',
        dosageForm: 'Capsule',
        manufacturer: 'GSK',
        supplier: 'MedSupply Inc.',
        batchNumber: 'AMX2024001',
        expiryDate: '2025-08-15',
        manufacturingDate: '2024-02-15',
        quantity: 500,
        unit: 'capsules',
        costPerUnit: 0.75,
        sellingPrice: 1.25,
        reorderLevel: 100,
        maxStockLevel: 1000,
        storageConditions: 'Store at room temperature',
        barcode: '123456789012',
        isControlled: false,
        requiresPrescription: true,
        isActive: true,
        lastUpdated: '2024-12-20'
      },
      {
        id: 'D002',
        name: 'Ibuprofen 400mg Tablets',
        genericName: 'Ibuprofen',
        brandName: 'Advil',
        category: 'Pain Relief',
        therapeuticClass: 'NSAIDs',
        strength: '400mg',
        dosageForm: 'Tablet',
        manufacturer: 'Pfizer',
        supplier: 'PharmaDist Ltd.',
        batchNumber: 'IBU2024002',
        expiryDate: '2025-12-30',
        manufacturingDate: '2024-06-30',
        quantity: 25,
        unit: 'tablets',
        costPerUnit: 0.35,
        sellingPrice: 0.65,
        reorderLevel: 50,
        maxStockLevel: 500,
        storageConditions: 'Store in dry place',
        isControlled: false,
        requiresPrescription: false,
        isActive: true,
        lastUpdated: '2024-12-25'
      },
      {
        id: 'D003',
        name: 'Atorvastatin 20mg Tablets',
        genericName: 'Atorvastatin',
        brandName: 'Lipitor',
        category: 'Cardiovascular',
        therapeuticClass: 'Statins',
        strength: '20mg',
        dosageForm: 'Tablet',
        manufacturer: 'Pfizer',
        supplier: 'CardioMeds Co.',
        batchNumber: 'ATO2024003',
        expiryDate: '2025-10-20',
        manufacturingDate: '2024-04-20',
        quantity: 200,
        unit: 'tablets',
        costPerUnit: 1.20,
        sellingPrice: 2.00,
        reorderLevel: 50,
        maxStockLevel: 300,
        storageConditions: 'Store below 25°C',
        isControlled: false,
        requiresPrescription: true,
        isActive: true,
        lastUpdated: '2024-12-22'
      },
      {
        id: 'D004',
        name: 'Morphine Sulfate 10mg Injection',
        genericName: 'Morphine Sulfate',
        brandName: 'MS Contin',
        category: 'Controlled Substances',
        therapeuticClass: 'Opioid Analgesics',
        strength: '10mg/ml',
        dosageForm: 'Injection',
        manufacturer: 'Mallinckrodt',
        supplier: 'Controlled Meds Inc.',
        batchNumber: 'MOR2024001',
        expiryDate: '2025-06-15',
        manufacturingDate: '2024-01-15',
        quantity: 15,
        unit: 'vials',
        costPerUnit: 12.50,
        sellingPrice: 20.00,
        reorderLevel: 10,
        maxStockLevel: 50,
        storageConditions: 'Store in controlled environment',
        isControlled: true,
        requiresPrescription: true,
        isActive: true,
        lastUpdated: '2024-12-26'
      },
      {
        id: 'D005',
        name: 'Metformin 500mg Tablets',
        genericName: 'Metformin HCl',
        brandName: 'Glucophage',
        category: 'Diabetes',
        therapeuticClass: 'Biguanides',
        strength: '500mg',
        dosageForm: 'Tablet',
        manufacturer: 'Teva',
        supplier: 'DiabetesCare Ltd.',
        batchNumber: 'MET2024004',
        expiryDate: '2026-03-10',
        manufacturingDate: '2024-09-10',
        quantity: 800,
        unit: 'tablets',
        costPerUnit: 0.15,
        sellingPrice: 0.30,
        reorderLevel: 100,
        maxStockLevel: 1000,
        storageConditions: 'Store at room temperature',
        isControlled: false,
        requiresPrescription: true,
        isActive: true,
        lastUpdated: '2024-12-24'
      }
    ],
    stockMovements: [
      {
        id: 'SM001',
        drugId: 'D004',
        drugName: 'Morphine Sulfate 10mg Injection',
        movementType: 'Out',
        quantity: 5,
        batchNumber: 'MOR2024001',
        reason: 'Dispensed to patient',
        reference: 'RX003',
        performedBy: 'Pharmacist 1',
        date: '2024-12-26',
        time: '12:00',
        notes: 'Emergency prescription'
      },
      {
        id: 'SM002',
        drugId: 'D002',
        drugName: 'Ibuprofen 400mg Tablets',
        movementType: 'Out',
        quantity: 50,
        batchNumber: 'IBU2024002',
        reason: 'Dispensed to patients',
        performedBy: 'Pharmacist 2',
        date: '2024-12-26',
        time: '14:30'
      },
      {
        id: 'SM003',
        drugId: 'D001',
        drugName: 'Amoxicillin 500mg Capsules',
        movementType: 'In',
        quantity: 200,
        batchNumber: 'AMX2024002',
        reason: 'New stock received',
        reference: 'PO-2024-156',
        performedBy: 'Inventory Manager',
        date: '2024-12-25',
        time: '10:00'
      }
    ],
    expiryAlerts: [
      {
        id: 'EA001',
        drugId: 'D004',
        drugName: 'Morphine Sulfate 10mg Injection',
        batchNumber: 'MOR2024001',
        expiryDate: '2025-06-15',
        quantity: 15,
        daysUntilExpiry: 171,
        alertLevel: 'Warning',
        status: 'Active',
        createdDate: '2024-12-26'
      },
      {
        id: 'EA002',
        drugId: 'D007',
        drugName: 'Insulin Rapid Acting',
        batchNumber: 'INS2024001',
        expiryDate: '2025-01-30',
        quantity: 8,
        daysUntilExpiry: 35,
        alertLevel: 'Critical',
        status: 'Active',
        createdDate: '2024-12-26'
      }
    ],
    lowStockAlerts: [
      {
        id: 'LSA001',
        drugId: 'D002',
        drugName: 'Ibuprofen 400mg Tablets',
        currentStock: 25,
        reorderLevel: 50,
        suggestedOrderQuantity: 200,
        lastOrderDate: '2024-11-15',
        supplier: 'PharmaDist Ltd.',
        alertLevel: 'Warning',
        status: 'Active',
        createdDate: '2024-12-26'
      },
      {
        id: 'LSA002',
        drugId: 'D004',
        drugName: 'Morphine Sulfate 10mg Injection',
        currentStock: 15,
        reorderLevel: 10,
        suggestedOrderQuantity: 25,
        supplier: 'Controlled Meds Inc.',
        alertLevel: 'Critical',
        status: 'Active',
        createdDate: '2024-12-26'
      }
    ],
    todayStats: {
      totalPrescriptions: 35,
      dispensedPrescriptions: 25,
      rejectedPrescriptions: 2,
      totalRevenue: 1250.75,
      averageProcessingTime: '8 minutes',
      mostDispensedDrug: 'Paracetamol 500mg'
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