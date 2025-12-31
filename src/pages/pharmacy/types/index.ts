// Pharmacy Dashboard Types
export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  patientPhone: string;
  patientAllergies?: string[];
  doctorId: string;
  doctorName: string;
  department: string;
  prescriptionDate: string;
  prescriptionTime: string;
  medications: PrescribedMedication[];
  status: 'Pending' | 'Approved' | 'Dispensed' | 'Rejected' | 'Needs Clarification';
  priority: 'Normal' | 'Urgent' | 'Emergency';
  notes?: string;
  pharmacistNotes?: string;
  verifiedBy?: string;
  verifiedDate?: string;
  dispensedBy?: string;
  dispensedDate?: string;
  dispensedTime?: string;
  totalCost?: number;
  insuranceCovered?: boolean;
  patientType: 'Inpatient' | 'Outpatient';
}

export interface PrescribedMedication {
  id: string;
  drugId: string;
  drugName: string;
  genericName?: string;
  strength: string;
  dosageForm: string;
  quantity: number;
  unit: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  route: string;
  cost: number;
  dispensed: boolean;
  dispensedQuantity?: number;
  batchNumber?: string;
  expiryDate?: string;
  substituted?: boolean;
  substitutedWith?: string;
  substitutionReason?: string;
}

export interface Drug {
  id: string;
  name: string;
  genericName: string;
  brandName?: string;
  category: string;
  therapeuticClass: string;
  strength: string;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Cream' | 'Drops' | 'Inhaler' | 'Patch';
  manufacturer: string;
  supplier: string;
  batchNumber: string;
  expiryDate: string;
  manufacturingDate: string;
  quantity: number;
  unit: string;
  costPerUnit: number;
  sellingPrice: number;
  reorderLevel: number;
  maxStockLevel: number;
  storageConditions: string;
  barcode?: string;
  isControlled: boolean;
  requiresPrescription: boolean;
  isActive: boolean;
  lastUpdated: string;
}

export interface DrugBatch {
  id: string;
  drugId: string;
  batchNumber: string;
  quantity: number;
  expiryDate: string;
  manufacturingDate: string;
  supplier: string;
  costPerUnit: number;
  receivedDate: string;
  status: 'Active' | 'Expired' | 'Recalled' | 'Quarantined';
}

export interface StockMovement {
  id: string;
  drugId: string;
  drugName: string;
  movementType: 'In' | 'Out' | 'Adjustment' | 'Transfer' | 'Disposal';
  quantity: number;
  batchNumber: string;
  reason: string;
  reference?: string;
  performedBy: string;
  date: string;
  time: string;
  notes?: string;
}

export interface ExpiryAlert {
  id: string;
  drugId: string;
  drugName: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  daysUntilExpiry: number;
  alertLevel: 'Critical' | 'Warning' | 'Info';
  status: 'Active' | 'Acknowledged' | 'Resolved';
  createdDate: string;
}

export interface LowStockAlert {
  id: string;
  drugId: string;
  drugName: string;
  currentStock: number;
  reorderLevel: number;
  suggestedOrderQuantity: number;
  lastOrderDate?: string;
  supplier: string;
  alertLevel: 'Critical' | 'Warning';
  status: 'Active' | 'Ordered' | 'Resolved';
  createdDate: string;
}

export interface DrugInteraction {
  id: string;
  drug1Id: string;
  drug1Name: string;
  drug2Id: string;
  drug2Name: string;
  interactionType: 'Major' | 'Moderate' | 'Minor';
  description: string;
  clinicalEffect: string;
  recommendation: string;
  severity: 'Contraindicated' | 'Serious' | 'Significant' | 'Minor';
}

export interface PharmacyDashboardData {
  pendingPrescriptions: number;
  approvedPrescriptions: number;
  dispensedToday: number;
  lowStockItems: number;
  expiringDrugs: number;
  totalDrugs: number;
  prescriptions: Prescription[];
  drugs: Drug[];
  stockMovements: StockMovement[];
  expiryAlerts: ExpiryAlert[];
  lowStockAlerts: LowStockAlert[];
  todayStats: {
    totalPrescriptions: number;
    dispensedPrescriptions: number;
    rejectedPrescriptions: number;
    totalRevenue: number;
    averageProcessingTime: string;
    mostDispensedDrug: string;
  };
}