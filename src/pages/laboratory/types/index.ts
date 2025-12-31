// Laboratory Dashboard Types
export interface TestRequest {
  id: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  department: string;
  requestDate: string;
  requestTime: string;
  testType: string;
  testCategory: 'Blood Test' | 'Urine Test' | 'Imaging' | 'Microbiology' | 'Chemistry' | 'Pathology' | 'Genetics';
  priority: 'Normal' | 'Urgent' | 'STAT' | 'Routine';
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled' | 'On Hold';
  specimenType: string;
  specimenCollected: boolean;
  collectionDate?: string;
  collectionTime?: string;
  instructions?: string;
  clinicalInfo?: string;
  estimatedTime?: string;
  notes?: string;
}

export interface TestResult {
  id: string;
  testRequestId: string;
  patientId: string;
  patientName: string;
  testType: string;
  testCategory: string;
  results: TestResultValue[];
  overallStatus: 'Normal' | 'Abnormal' | 'Critical' | 'Pending';
  completedDate: string;
  completedTime: string;
  technicianId: string;
  technicianName: string;
  reviewedBy?: string;
  reviewDate?: string;
  reportGenerated: boolean;
  reportUrl?: string;
  comments?: string;
  flagged: boolean;
  flagReason?: string;
}

export interface TestResultValue {
  parameter: string;
  value: string;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'High' | 'Low' | 'Critical';
  flag?: string;
}

export interface TestTemplate {
  id: string;
  name: string;
  category: string;
  parameters: TestParameter[];
  specimenType: string;
  estimatedTime: string;
  instructions: string;
  isActive: boolean;
}

export interface TestParameter {
  name: string;
  unit: string;
  referenceRange: string;
  type: 'numeric' | 'text' | 'select';
  options?: string[];
  required: boolean;
}

export interface Equipment {
  id: string;
  name: string;
  type: string;
  model: string;
  serialNumber: string;
  status: 'Available' | 'In Use' | 'Maintenance' | 'Out of Order';
  location: string;
  lastMaintenance: string;
  nextMaintenance: string;
  calibrationDate: string;
  calibrationDue: string;
}

export interface QualityControl {
  id: string;
  testType: string;
  controlLevel: 'Level 1' | 'Level 2' | 'Level 3';
  expectedValue: string;
  actualValue: string;
  status: 'Pass' | 'Fail' | 'Warning';
  runDate: string;
  runTime: string;
  technicianId: string;
  technicianName: string;
  comments?: string;
}

export interface LabDashboardData {
  pendingTests: number;
  inProgressTests: number;
  completedTests: number;
  urgentTests: number;
  criticalResults: number;
  equipmentIssues: number;
  testRequests: TestRequest[];
  testResults: TestResult[];
  equipment: Equipment[];
  qualityControls: QualityControl[];
  todayStats: {
    totalRequests: number;
    completedToday: number;
    pendingCollection: number;
    criticalResults: number;
    averageProcessingTime: string;
    equipmentUtilization: string;
  };
}