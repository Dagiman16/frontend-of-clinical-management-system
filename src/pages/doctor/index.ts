// Doctor role pages and components
export { default as DoctorMainDashboard } from './DoctorMainDashboard';
export { default as DoctorDashboard } from './DoctorDashboard';
export { default as DoctorsPage } from './DoctorsPage';
export { default as AppointmentsPage } from './AppointmentsPage';
export { default as PatientsPage } from './PatientsPage';

// Doctor components
export { default as TodaysAppointments } from './components/TodaysAppointments';
export { default as PatientQueue } from './components/PatientQueue';
export { default as LabResults } from './components/LabResults';
export { default as PrescriptionHistory } from './components/PrescriptionHistory';
export { default as PatientHistory } from './components/PatientHistory';
export { default as QuickActions } from './components/QuickActions';

// Doctor hooks
export { useDoctorData } from './hooks/useDoctorData';

// Doctor types
export * from './types';