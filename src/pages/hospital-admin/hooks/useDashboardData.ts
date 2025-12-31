import { useState } from 'react';
import { toast } from 'sonner';
import { 
  Department, 
  PendingRegistration, 
  StaffMember, 
  DashboardStats,
  NewDepartment,
  NewStaff
} from '../types';

export function useDashboardData() {
  // Mock data - in real app this would come from API
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Emergency Department',
      head: 'Dr. Sarah Johnson',
      staffCount: 15,
      patientsToday: 52,
      status: 'Active',
      capacity: 60,
      occupancy: 87
    },
    {
      id: '2',
      name: 'Cardiology',
      head: 'Dr. Michael Chen',
      staffCount: 12,
      patientsToday: 28,
      status: 'Active',
      capacity: 35,
      occupancy: 80
    },
    {
      id: '3',
      name: 'Pediatrics',
      head: 'Dr. Emily Davis',
      staffCount: 10,
      patientsToday: 22,
      status: 'Active',
      capacity: 30,
      occupancy: 73
    },
    {
      id: '4',
      name: 'Orthopedics',
      head: 'Dr. Robert Wilson',
      staffCount: 8,
      patientsToday: 15,
      status: 'Active',
      capacity: 20,
      occupancy: 75
    },
    {
      id: '5',
      name: 'Surgery',
      head: 'Dr. Lisa Anderson',
      staffCount: 18,
      patientsToday: 12,
      status: 'Maintenance',
      capacity: 15,
      occupancy: 80
    },
    {
      id: '6',
      name: 'Radiology',
      head: 'Dr. James Miller',
      staffCount: 6,
      patientsToday: 35,
      status: 'Active',
      capacity: 40,
      occupancy: 88
    }
  ]);

  const [pendingRegistrations, setPendingRegistrations] = useState<PendingRegistration[]>([
    {
      id: '1',
      name: 'Dr. Amanda Rodriguez',
      role: 'Doctor',
      department: 'Neurology',
      email: 'amanda.rodriguez@email.com',
      phone: '+1-555-0123',
      submittedDate: '2024-01-15',
      experience: '8 years',
      specialty: 'Neurosurgery'
    },
    {
      id: '2',
      name: 'Lisa Thompson',
      role: 'Nurse',
      department: 'ICU',
      email: 'lisa.thompson@email.com',
      phone: '+1-555-0124',
      submittedDate: '2024-01-14',
      experience: '5 years'
    },
    {
      id: '3',
      name: 'James Miller',
      role: 'Staff',
      department: 'Administration',
      email: 'james.miller@email.com',
      phone: '+1-555-0125',
      submittedDate: '2024-01-13',
      experience: '3 years'
    },
    {
      id: '4',
      name: 'Dr. Kevin Park',
      role: 'Doctor',
      department: 'Cardiology',
      email: 'kevin.park@email.com',
      phone: '+1-555-0126',
      submittedDate: '2024-01-12',
      experience: '12 years',
      specialty: 'Interventional Cardiology'
    },
    {
      id: '5',
      name: 'Maria Santos',
      role: 'Nurse',
      department: 'Emergency',
      email: 'maria.santos@email.com',
      phone: '+1-555-0127',
      submittedDate: '2024-01-11',
      experience: '7 years'
    }
  ]);

  const [recentStaff, setRecentStaff] = useState<StaffMember[]>([
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      role: 'Doctor',
      department: 'Emergency Department',
      status: 'Active',
      joinDate: '2023-03-15',
      patientsToday: 18,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Maria Garcia',
      role: 'Nurse',
      department: 'ICU',
      status: 'Active',
      joinDate: '2023-06-20',
      patientsToday: 12,
      rating: 4.9
    },
    {
      id: '3',
      name: 'Dr. Michael Chen',
      role: 'Doctor',
      department: 'Cardiology',
      status: 'On Leave',
      joinDate: '2022-11-10',
      patientsToday: 0,
      rating: 4.7
    },
    {
      id: '4',
      name: 'Jennifer Lee',
      role: 'Nurse',
      department: 'Pediatrics',
      status: 'Active',
      joinDate: '2023-08-05',
      patientsToday: 8,
      rating: 4.6
    },
    {
      id: '5',
      name: 'Dr. Robert Wilson',
      role: 'Doctor',
      department: 'Orthopedics',
      status: 'Active',
      joinDate: '2023-01-20',
      patientsToday: 10,
      rating: 4.8
    },
    {
      id: '6',
      name: 'Carlos Rodriguez',
      role: 'Staff',
      department: 'Administration',
      status: 'Active',
      joinDate: '2023-09-12',
      patientsToday: 0,
      rating: 4.5
    }
  ]);

  // Calculate statistics
  const stats: DashboardStats = {
    totalStaff: departments.reduce((sum, dept) => sum + dept.staffCount, 0),
    totalPatientsToday: departments.reduce((sum, dept) => sum + dept.patientsToday, 0),
    avgOccupancy: Math.round(departments.reduce((sum, dept) => sum + dept.occupancy, 0) / departments.length),
    activeDepartments: departments.filter(dept => dept.status === 'Active').length,
    pendingApprovalsCount: pendingRegistrations.length
  };

  // Handlers
  const handleAddDepartment = (newDepartment: NewDepartment) => {
    if (!newDepartment.name || !newDepartment.head) {
      toast.error('Please fill in required fields');
      return false;
    }

    const department: Department = {
      id: Date.now().toString(),
      name: newDepartment.name,
      head: newDepartment.head,
      staffCount: 0,
      patientsToday: 0,
      status: 'Active',
      capacity: newDepartment.capacity,
      occupancy: 0
    };

    setDepartments([...departments, department]);
    toast.success('Department added successfully');
    return true;
  };

  const handleApproveRegistration = (registration: PendingRegistration) => {
    setPendingRegistrations(prev => prev.filter(r => r.id !== registration.id));
    toast.success(`${registration.name} has been approved and added to ${registration.department}`);
  };

  const handleRejectRegistration = (registration: PendingRegistration) => {
    setPendingRegistrations(prev => prev.filter(r => r.id !== registration.id));
    toast.error(`${registration.name}'s registration has been rejected`);
  };

  const handleAddStaff = (newStaff: NewStaff) => {
    if (!newStaff.name || !newStaff.department || !newStaff.email) {
      toast.error('Please fill in required fields');
      return false;
    }

    const staff: StaffMember = {
      id: Date.now().toString(),
      name: newStaff.name,
      role: newStaff.role as 'Doctor' | 'Nurse' | 'Staff',
      department: newStaff.department,
      status: 'Active',
      joinDate: new Date().toISOString().split('T')[0],
      patientsToday: 0,
      rating: 0
    };

    setRecentStaff([staff, ...recentStaff]);
    toast.success('Staff member added successfully');
    return true;
  };

  return {
    departments,
    pendingRegistrations,
    recentStaff,
    stats,
    handlers: {
      handleAddDepartment,
      handleApproveRegistration,
      handleRejectRegistration,
      handleAddStaff
    }
  };
}