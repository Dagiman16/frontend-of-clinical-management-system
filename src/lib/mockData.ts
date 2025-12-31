// Mock data for frontend-only mode
export const mockDoctors = [
  {
    _id: '1',
    name: 'Dr. Amanuel Tesfaye',
    specialization: 'Cardiology',
    phone: '+251911234567',
    email: 'amanuel@wucms.edu.et',
    department: 'Cardiology',
    status: 'Active',
    availability: 'Available',
    experience: '10 years',
    patientsToday: 12,
    shift: 'Morning (8AM-4PM)',
  },
  {
    _id: '2',
    name: 'Dr. Meron Hailu',
    specialization: 'Pediatrics',
    phone: '+251922345678',
    email: 'meron@wucms.edu.et',
    department: 'Pediatrics',
    status: 'Active',
    availability: 'Busy',
    experience: '8 years',
    patientsToday: 15,
    shift: 'Afternoon (12PM-8PM)',
  },
  {
    _id: '3',
    name: 'Dr. Yonas Bekele',
    specialization: 'Surgery',
    phone: '+251933456789',
    email: 'yonas@wucms.edu.et',
    department: 'Surgery',
    status: 'Active',
    availability: 'Available',
    experience: '15 years',
    patientsToday: 8,
    shift: 'Morning (8AM-4PM)',
  },
];

export const mockPatients = [
  {
    _id: '1',
    name: 'Almaz Tadesse',
    age: 35,
    gender: 'Female',
    phone: '+251911111111',
    email: 'almaz@email.com',
    address: 'Addis Ababa, Ethiopia',
    bloodType: 'O+',
    emergencyContact: '+251922222222',
    status: 'Active',
    lastVisit: '2024-12-20',
    condition: 'Hypertension',
  },
  {
    _id: '2',
    name: 'Dawit Mekonnen',
    age: 28,
    gender: 'Male',
    phone: '+251933333333',
    email: 'dawit@email.com',
    address: 'Bahir Dar, Ethiopia',
    bloodType: 'A+',
    emergencyContact: '+251944444444',
    status: 'Active',
    lastVisit: '2024-12-18',
    condition: 'Diabetes',
  },
];

export const mockNurses = [
  {
    _id: '1',
    name: 'Nurse Hanan Ahmed',
    department: 'ICU',
    phone: '+251955555555',
    email: 'hanan@wucms.edu.et',
    shift: 'Night (8PM-8AM)',
    status: 'Active',
    availability: 'Available',
    experience: '5 years',
    patientsAssigned: 8,
  },
  {
    _id: '2',
    name: 'Nurse Tigist Worku',
    department: 'Emergency',
    phone: '+251966666666',
    email: 'tigist@wucms.edu.et',
    shift: 'Day (8AM-8PM)',
    status: 'Active',
    availability: 'Busy',
    experience: '7 years',
    patientsAssigned: 12,
  },
];

export const mockRooms = [
  {
    _id: '1',
    number: '101',
    type: 'ICU',
    status: 'Occupied',
    capacity: 1,
    currentOccupancy: 1,
    equipment: ['Ventilator', 'Monitor'],
    floor: '1st Floor',
  },
  {
    _id: '2',
    number: '102',
    type: 'General',
    status: 'Available',
    capacity: 2,
    currentOccupancy: 0,
    equipment: ['Bed', 'TV'],
    floor: '1st Floor',
  },
];

export const mockMedications = [
  {
    _id: '1',
    name: 'Paracetamol 500mg',
    genericName: 'Acetaminophen',
    category: 'Analgesic',
    type: 'Tablet',
    quantity: 150,
    unit: 'Tablets',
    price: 5.50,
    expiryDate: '2025-12-31',
    supplier: 'PharmaCorp',
    batchNumber: 'PC2024001',
    status: 'In Stock',
    minStockLevel: 50,
    maxStockLevel: 500,
    location: 'A1-B2',
    description: 'Pain reliever and fever reducer',
  },
  {
    _id: '2',
    name: 'Amoxicillin 250mg',
    genericName: 'Amoxicillin',
    category: 'Antibiotic',
    type: 'Capsule',
    quantity: 25,
    unit: 'Capsules',
    price: 12.75,
    expiryDate: '2025-06-15',
    supplier: 'MedSupply Inc',
    batchNumber: 'MS2024002',
    status: 'Low Stock',
    minStockLevel: 50,
    maxStockLevel: 300,
    location: 'B3-C1',
    description: 'Broad-spectrum antibiotic',
  },
];

export const mockLabStaff = [
  {
    _id: '1',
    name: 'Dr. Getachew Mekonnen',
    role: 'Senior Lab Technician',
    phone: '+251911234567',
    email: 'getachew@wucms.edu.et',
    department: 'Clinical Laboratory',
    status: 'Active',
    availability: 'Available',
    experience: '8 years',
    testsToday: 45,
    specialization: 'Hematology & Biochemistry',
    shift: 'Morning (8AM-4PM)',
  },
  {
    _id: '2',
    name: 'Meron Tadesse',
    role: 'Lab Technician',
    phone: '+251922345678',
    email: 'meron.t@wucms.edu.et',
    department: 'Microbiology Lab',
    status: 'Active',
    availability: 'Busy',
    experience: '4 years',
    testsToday: 32,
    specialization: 'Microbiology & Serology',
    shift: 'Afternoon (12PM-8PM)',
  },
];

export const mockReceptionists = [
  {
    _id: '1',
    name: 'Alem Gebre',
    role: 'Senior Receptionist',
    phone: '+251911234567',
    email: 'alem@wucms.edu.et',
    department: 'Main Reception',
    status: 'Active',
    availability: 'Available',
    experience: '5 years',
    appointmentsToday: 24,
    shift: 'Morning (8AM-4PM)',
  },
  {
    _id: '2',
    name: 'Meron Tesfaye',
    role: 'Receptionist',
    phone: '+251922345678',
    email: 'meron@wucms.edu.et',
    department: 'Emergency Reception',
    status: 'Active',
    availability: 'Busy',
    experience: '3 years',
    appointmentsToday: 18,
    shift: 'Afternoon (12PM-8PM)',
  },
];

export const mockConcerns = [
  {
    _id: '1',
    title: 'Equipment malfunction in ICU',
    description: 'Ventilator not working properly in room 101',
    category: 'Equipment',
    priority: 'High',
    status: 'Open',
    reportedBy: 'Dr. Ammor',
    createdAt: new Date('2024-12-20T09:30:00'),
    assignedTo: 'Maintenance Team',
  },
  {
    _id: '2',
    title: 'Staff shortage in Emergency',
    description: 'Need more nurses for night shift',
    category: 'Staffing',
    priority: 'Critical',
    status: 'In Progress',
    reportedBy: 'Head Nurse Sarah',
    createdAt: new Date('2024-12-20T08:15:00'),
    assignedTo: 'HR Department',
  },
];

export const mockAppointments = [
  {
    _id: '1',
    patientName: 'Almaz Tadesse',
    doctorName: 'Dr. Amanuel Tesfaye',
    date: '2024-12-24',
    time: '10:00 AM',
    type: 'Consultation',
    status: 'Scheduled',
    department: 'Cardiology',
    notes: 'Regular checkup',
  },
  {
    _id: '2',
    patientName: 'Dawit Mekonnen',
    doctorName: 'Dr. Meron Hailu',
    date: '2024-12-24',
    time: '2:00 PM',
    type: 'Follow-up',
    status: 'Confirmed',
    department: 'Pediatrics',
    notes: 'Diabetes follow-up',
  },
];

export const mockInvoices = [
  {
    _id: '1',
    invoiceNumber: 'INV-2024-001',
    patientName: 'Almaz Tadesse',
    amount: 250.00,
    status: 'Paid',
    date: '2024-12-20',
    services: ['Consultation', 'Blood Test'],
    paymentMethod: 'Cash',
  },
  {
    _id: '2',
    invoiceNumber: 'INV-2024-002',
    patientName: 'Dawit Mekonnen',
    amount: 180.00,
    status: 'Pending',
    date: '2024-12-22',
    services: ['X-Ray', 'Consultation'],
    paymentMethod: null,
  },
];

export const mockUsers = [
  {
    _id: '1',
    name: 'Admin User',
    email: 'admin@wucms.edu.et',
    role: 'Admin',
    status: 'Active',
    createdAt: '2024-01-01',
  },
  {
    _id: '2',
    name: 'Dr. Amanuel Tesfaye',
    email: 'amanuel@wucms.edu.et',
    role: 'Doctor',
    status: 'Active',
    createdAt: '2024-01-15',
  },
  {
    _id: '3',
    name: 'Nurse Hanan Ahmed',
    email: 'hanan@wucms.edu.et',
    role: 'Nurse',
    status: 'Active',
    createdAt: '2024-02-01',
  },
];

// Mock API functions that return promises to simulate real API calls
export const mockApi = {
  // Simulate API delay
  delay: (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms)),

  // Doctors
  doctors: {
    getAll: async () => {
      await mockApi.delay();
      return mockDoctors;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newDoctor = { ...data, _id: Date.now().toString() };
      mockDoctors.push(newDoctor);
      return newDoctor;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockDoctors.findIndex(d => d._id === id);
      if (index !== -1) {
        mockDoctors[index] = { ...mockDoctors[index], ...data };
        return mockDoctors[index];
      }
      throw new Error('Doctor not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockDoctors.findIndex(d => d._id === id);
      if (index !== -1) {
        mockDoctors.splice(index, 1);
        return { success: true };
      }
      throw new Error('Doctor not found');
    },
  },

  // Patients
  patients: {
    getAll: async () => {
      await mockApi.delay();
      return mockPatients;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newPatient = { ...data, _id: Date.now().toString() };
      mockPatients.push(newPatient);
      return newPatient;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockPatients.findIndex(p => p._id === id);
      if (index !== -1) {
        mockPatients[index] = { ...mockPatients[index], ...data };
        return mockPatients[index];
      }
      throw new Error('Patient not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockPatients.findIndex(p => p._id === id);
      if (index !== -1) {
        mockPatients.splice(index, 1);
        return { success: true };
      }
      throw new Error('Patient not found');
    },
  },

  // Nurses
  nurses: {
    getAll: async () => {
      await mockApi.delay();
      return mockNurses;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newNurse = { ...data, _id: Date.now().toString() };
      mockNurses.push(newNurse);
      return newNurse;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockNurses.findIndex(n => n._id === id);
      if (index !== -1) {
        mockNurses[index] = { ...mockNurses[index], ...data };
        return mockNurses[index];
      }
      throw new Error('Nurse not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockNurses.findIndex(n => n._id === id);
      if (index !== -1) {
        mockNurses.splice(index, 1);
        return { success: true };
      }
      throw new Error('Nurse not found');
    },
  },

  // Rooms
  rooms: {
    getAll: async () => {
      await mockApi.delay();
      return mockRooms;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newRoom = { ...data, _id: Date.now().toString() };
      mockRooms.push(newRoom);
      return newRoom;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockRooms.findIndex(r => r._id === id);
      if (index !== -1) {
        mockRooms[index] = { ...mockRooms[index], ...data };
        return mockRooms[index];
      }
      throw new Error('Room not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockRooms.findIndex(r => r._id === id);
      if (index !== -1) {
        mockRooms.splice(index, 1);
        return { success: true };
      }
      throw new Error('Room not found');
    },
  },

  // Medications
  medications: {
    getAll: async () => {
      await mockApi.delay();
      return mockMedications;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newMedication = { ...data, _id: Date.now().toString() };
      mockMedications.push(newMedication);
      return newMedication;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockMedications.findIndex(m => m._id === id);
      if (index !== -1) {
        mockMedications[index] = { ...mockMedications[index], ...data };
        return mockMedications[index];
      }
      throw new Error('Medication not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockMedications.findIndex(m => m._id === id);
      if (index !== -1) {
        mockMedications.splice(index, 1);
        return { success: true };
      }
      throw new Error('Medication not found');
    },
  },

  // Lab Staff
  labStaff: {
    getAll: async () => {
      await mockApi.delay();
      return mockLabStaff;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newStaff = { ...data, _id: Date.now().toString() };
      mockLabStaff.push(newStaff);
      return newStaff;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockLabStaff.findIndex(s => s._id === id);
      if (index !== -1) {
        mockLabStaff[index] = { ...mockLabStaff[index], ...data };
        return mockLabStaff[index];
      }
      throw new Error('Lab staff not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockLabStaff.findIndex(s => s._id === id);
      if (index !== -1) {
        mockLabStaff.splice(index, 1);
        return { success: true };
      }
      throw new Error('Lab staff not found');
    },
  },

  // Receptionists
  receptionists: {
    getAll: async () => {
      await mockApi.delay();
      return mockReceptionists;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newReceptionist = { ...data, _id: Date.now().toString() };
      mockReceptionists.push(newReceptionist);
      return newReceptionist;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockReceptionists.findIndex(r => r._id === id);
      if (index !== -1) {
        mockReceptionists[index] = { ...mockReceptionists[index], ...data };
        return mockReceptionists[index];
      }
      throw new Error('Receptionist not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockReceptionists.findIndex(r => r._id === id);
      if (index !== -1) {
        mockReceptionists.splice(index, 1);
        return { success: true };
      }
      throw new Error('Receptionist not found');
    },
  },

  // Concerns
  concerns: {
    getAll: async () => {
      await mockApi.delay();
      return mockConcerns;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newConcern = { ...data, _id: Date.now().toString(), createdAt: new Date() };
      mockConcerns.push(newConcern);
      return newConcern;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockConcerns.findIndex(c => c._id === id);
      if (index !== -1) {
        mockConcerns[index] = { ...mockConcerns[index], ...data };
        return mockConcerns[index];
      }
      throw new Error('Concern not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockConcerns.findIndex(c => c._id === id);
      if (index !== -1) {
        mockConcerns.splice(index, 1);
        return { success: true };
      }
      throw new Error('Concern not found');
    },
  },

  // Appointments
  appointments: {
    getAll: async () => {
      await mockApi.delay();
      return mockAppointments;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newAppointment = { ...data, _id: Date.now().toString() };
      mockAppointments.push(newAppointment);
      return newAppointment;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockAppointments.findIndex(a => a._id === id);
      if (index !== -1) {
        mockAppointments[index] = { ...mockAppointments[index], ...data };
        return mockAppointments[index];
      }
      throw new Error('Appointment not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockAppointments.findIndex(a => a._id === id);
      if (index !== -1) {
        mockAppointments.splice(index, 1);
        return { success: true };
      }
      throw new Error('Appointment not found');
    },
  },

  // Invoices/Billing
  invoices: {
    getAll: async () => {
      await mockApi.delay();
      return mockInvoices;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newInvoice = { ...data, _id: Date.now().toString() };
      mockInvoices.push(newInvoice);
      return newInvoice;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockInvoices.findIndex(i => i._id === id);
      if (index !== -1) {
        mockInvoices[index] = { ...mockInvoices[index], ...data };
        return mockInvoices[index];
      }
      throw new Error('Invoice not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockInvoices.findIndex(i => i._id === id);
      if (index !== -1) {
        mockInvoices.splice(index, 1);
        return { success: true };
      }
      throw new Error('Invoice not found');
    },
  },

  // Users
  users: {
    getAll: async () => {
      await mockApi.delay();
      return mockUsers;
    },
    create: async (data: any) => {
      await mockApi.delay();
      const newUser = { ...data, _id: Date.now().toString() };
      mockUsers.push(newUser);
      return newUser;
    },
    update: async (id: string, data: any) => {
      await mockApi.delay();
      const index = mockUsers.findIndex(u => u._id === id);
      if (index !== -1) {
        mockUsers[index] = { ...mockUsers[index], ...data };
        return mockUsers[index];
      }
      throw new Error('User not found');
    },
    delete: async (id: string) => {
      await mockApi.delay();
      const index = mockUsers.findIndex(u => u._id === id);
      if (index !== -1) {
        mockUsers.splice(index, 1);
        return { success: true };
      }
      throw new Error('User not found');
    },
  },
};