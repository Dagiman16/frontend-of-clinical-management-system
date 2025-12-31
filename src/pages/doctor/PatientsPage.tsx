import { useState, useEffect } from 'react'
import { Search, Plus, Eye, Pencil, Trash2, Filter, FileText, Download, Activity, Users, AlertCircle, TrendingUp } from 'lucide-react'
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  department: string;
  admitDate: string;
  status: 'Critical' | 'Stable' | 'Recovering';
  room: string;
  doctor?: string;
  diagnosis?: string;
  phone?: string;
  bloodGroup?: string;
  emergencyContact?: string;
}

const patientsData: Patient[] = [
  { id: 1, name: 'Uzoir Khan', age: 45, gender: 'Male', department: 'Cardiovascular', admitDate: '3 Mar, 2025', status: 'Critical', room: '101', doctor: 'Dr. Ammor', diagnosis: 'Cardiac arrest recovery', phone: '+0123456789', bloodGroup: 'O+', emergencyContact: '+0987654321' },
  { id: 2, name: 'Haris Ahmed', age: 32, gender: 'Male', department: 'Neurology', admitDate: '4 Mar, 2025', status: 'Stable', room: '203', doctor: 'Dr. Abdullah', diagnosis: 'Migraine treatment', phone: '+0123456790', bloodGroup: 'A+', emergencyContact: '+0987654322' },
  { id: 3, name: 'Hamza Ali', age: 28, gender: 'Male', department: 'Gynecology', admitDate: '5 Mar, 2025', status: 'Recovering', room: '305', doctor: 'Dr. Khan', diagnosis: 'Post-surgery recovery', phone: '+0123456791', bloodGroup: 'B+', emergencyContact: '+0987654323' },
  { id: 4, name: 'Sarah Wilson', age: 56, gender: 'Female', department: 'Orthopedics', admitDate: '6 Mar, 2025', status: 'Stable', room: '107', doctor: 'Dr. Alio', diagnosis: 'Fracture treatment', phone: '+0123456792', bloodGroup: 'AB+', emergencyContact: '+0987654324' },
  { id: 5, name: 'John Smith', age: 63, gender: 'Male', department: 'Cardiology', admitDate: '7 Mar, 2025', status: 'Critical', room: '202', doctor: 'Dr. Ammor', diagnosis: 'Heart condition monitoring', phone: '+0123456793', bloodGroup: 'O-', emergencyContact: '+0987654325' },
  { id: 6, name: 'Emma Brown', age: 41, gender: 'Female', department: 'Dermatology', admitDate: '8 Mar, 2025', status: 'Recovering', room: '408', doctor: 'Dr. Khan', diagnosis: 'Skin treatment', phone: '+0123456794', bloodGroup: 'A-', emergencyContact: '+0987654326' },
];

function PatientsPage() {
  const token = useAuthStore((s) => s.token);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewDialog, setViewDialog] = useState<Patient | null>(null);
  const [editDialog, setEditDialog] = useState<Patient | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [dischargeDialog, setDischargeDialog] = useState<Patient | null>(null);

  // Fetch patients from backend
  useEffect(() => {
    const fetchPatients = async () => {
      if (!token) return;
      try {
        setLoading(true);
        const data = await api.patients.getAll(token);
        // Map backend data to match interface
        const mapped = data.map((p: any) => ({
          id: p._id,
          name: p.name,
          age: calculateAge(p.dateOfBirth),
          gender: p.gender || 'Male',
          department: p.department || 'General',
          admitDate: p.admissionDate ? new Date(p.admissionDate).toLocaleDateString() : 'N/A',
          status: p.status || 'Stable',
          room: p.roomNumber || 'N/A',
          doctor: p.assignedDoctor?.name || 'Not assigned',
          diagnosis: p.medicalHistory || 'N/A',
          phone: p.phone,
          bloodGroup: p.bloodGroup,
          emergencyContact: p.emergencyContact
        }));
        setPatients(mapped);
      } catch (error) {
        console.error('Error fetching patients:', error);
        toast.error('Failed to load patients');
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, [token]);

  const calculateAge = (dob: string) => {
    if (!dob) return 0;
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
  };

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = 
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.room.includes(searchQuery);
    const matchesDept = departmentFilter === 'all' || patient.department.toLowerCase() === departmentFilter;
    const matchesStatus = statusFilter === 'all' || patient.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting patients list as ${format.toUpperCase()}...`);
  };

  const handleAddPatient = async (patientData: any) => {
    if (!token) return;
    try {
      await api.patients.create(token, patientData);
      toast.success('Patient added successfully!');
      // Refresh list
      const data = await api.patients.getAll(token);
      const mapped = data.map((p: any) => ({
        id: p._id,
        name: p.name,
        age: calculateAge(p.dateOfBirth),
        gender: p.gender || 'Male',
        department: p.department || 'General',
        admitDate: p.admissionDate ? new Date(p.admissionDate).toLocaleDateString() : 'N/A',
        status: p.status || 'Stable',
        room: p.roomNumber || 'N/A',
        doctor: p.assignedDoctor?.name || 'Not assigned',
        diagnosis: p.medicalHistory || 'N/A',
        phone: p.phone,
        bloodGroup: p.bloodGroup,
        emergencyContact: p.emergencyContact
      }));
      setPatients(mapped);
      setAddDialog(false);
    } catch (error) {
      toast.error('Failed to add patient');
    }
  };

  const handleEditPatient = async (id: number, patientData: any) => {
    if (!token) return;
    try {
      await api.patients.update(token, id.toString(), patientData);
      toast.success('Patient updated successfully!');
      // Refresh list
      const data = await api.patients.getAll(token);
      const mapped = data.map((p: any) => ({
        id: p._id,
        name: p.name,
        age: calculateAge(p.dateOfBirth),
        gender: p.gender || 'Male',
        department: p.department || 'General',
        admitDate: p.admissionDate ? new Date(p.admissionDate).toLocaleDateString() : 'N/A',
        status: p.status || 'Stable',
        room: p.roomNumber || 'N/A',
        doctor: p.assignedDoctor?.name || 'Not assigned',
        diagnosis: p.medicalHistory || 'N/A',
        phone: p.phone,
        bloodGroup: p.bloodGroup,
        emergencyContact: p.emergencyContact
      }));
      setPatients(mapped);
      setEditDialog(null);
    } catch (error) {
      toast.error('Failed to update patient');
    }
  };

  const handleDeletePatient = async (id: number) => {
    if (!token) return;
    if (!confirm('Delete this patient?')) return;
    try {
      await api.patients.delete(token, id.toString());
      toast.success('Patient deleted successfully!');
      setPatients(patients.filter(p => p.id !== id));
      setDischargeDialog(null);
    } catch (error) {
      toast.error('Failed to delete patient');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading patients...</p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Patients Management</h2>
            <p className="text-sm text-muted-foreground">
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" onClick={() => handleExport('pdf')} className="flex-1 sm:flex-none">
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('excel')} className="flex-1 sm:flex-none">
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
           
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Patients</p>
                <h3 className="text-2xl font-bold text-foreground">99</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Admitted Today</p>
                <h3 className="text-2xl font-bold text-foreground">12</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Critical</p>
                <h3 className="text-2xl font-bold text-foreground">8</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Discharged</p>
                <h3 className="text-2xl font-bold text-foreground">45</h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search patients by name or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="cardio">Cardiovascular</SelectItem>
                  <SelectItem value="neuro">Neurology</SelectItem>
                  <SelectItem value="ortho">Orthopedics</SelectItem>
                  <SelectItem value="derm">Dermatology</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="stable">Stable</SelectItem>
                  <SelectItem value="recovering">Recovering</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Patients Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Patient</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden md:table-cell">Age/Gender</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden lg:table-cell">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden sm:table-cell">Admit Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden xl:table-cell">Room</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className={`${
                            patient.status === 'Critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' :
                            patient.status === 'Stable' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' :
                            'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                          }`}>
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{patient.name}</p>
                          <p className="text-xs text-muted-foreground">ID: PT{patient.id.toString().padStart(4, '0')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">
                      {patient.age}y / {patient.gender}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">{patient.department}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{patient.admitDate}</td>
                    <td className="px-4 py-3 text-sm">
                      <Badge className={`${
                        patient.status === 'Critical' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                        patient.status === 'Stable' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {patient.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden xl:table-cell">{patient.room}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setViewDialog(patient)}>
                              <FileText className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Records</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-cyan-500 hover:text-cyan-600" onClick={() => setEditDialog(patient)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Patient</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-green-600 hover:text-green-700" onClick={() => setDischargeDialog(patient)}>
                              <Activity className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Discharge Patient</TooltipContent>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Records Dialog */}
        <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Patient Medical Record</DialogTitle>
              <DialogDescription>Complete patient information and medical history</DialogDescription>
            </DialogHeader>
            {viewDialog && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className={`${
                      viewDialog.status === 'Critical' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' :
                      viewDialog.status === 'Stable' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' :
                      'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                    } text-2xl`}>
                      {viewDialog.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground">{viewDialog.name}</h3>
                    <p className="text-muted-foreground">{viewDialog.age} years • {viewDialog.gender} • Blood: {viewDialog.bloodGroup}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-cyan-500">{viewDialog.department}</Badge>
                      <Badge variant="outline">Room {viewDialog.room}</Badge>
                    </div>
                  </div>
                  <Badge className={
                    viewDialog.status === 'Critical' ? 'bg-red-500' :
                    viewDialog.status === 'Stable' ? 'bg-green-500' : 'bg-blue-500'
                  }>
                    {viewDialog.status}
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Admission Date</p>
                      <p className="font-medium text-foreground">{viewDialog.admitDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Assigned Doctor</p>
                      <p className="font-medium text-foreground">{viewDialog.doctor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">{viewDialog.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Emergency Contact</p>
                      <p className="font-medium text-foreground">{viewDialog.emergencyContact}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Diagnosis</h4>
                    <p className="text-sm text-muted-foreground">{viewDialog.diagnosis}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Medical History</h4>
                    <p className="text-sm text-muted-foreground">No previous admissions on record.</p>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Add/Edit Patient Dialog */}
        <Dialog open={addDialog || !!editDialog} onOpenChange={() => { setAddDialog(false); setEditDialog(null); }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editDialog ? 'Edit Patient' : 'Admit New Patient'}</DialogTitle>
              <DialogDescription>
                {editDialog ? 'Update patient information' : 'Register a new patient admission'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input placeholder="John Doe" defaultValue={editDialog?.name} />
              </div>
              <div className="space-y-2">
                <Label>Age *</Label>
                <Input type="number" placeholder="25" defaultValue={editDialog?.age} />
              </div>
              <div className="space-y-2">
                <Label>Gender *</Label>
                <Select defaultValue={editDialog?.gender || 'Male'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Blood Group *</Label>
                <Select defaultValue={editDialog?.bloodGroup || 'O+'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department *</Label>
                <Select defaultValue={editDialog?.department || 'general'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="orthopedics">Orthopedics</SelectItem>
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Room Number *</Label>
                <Input placeholder="101" defaultValue={editDialog?.room} />
              </div>
              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input placeholder="+1234567890" defaultValue={editDialog?.phone} />
              </div>
              <div className="space-y-2">
                <Label>Emergency Contact *</Label>
                <Input placeholder="+0987654321" defaultValue={editDialog?.emergencyContact} />
              </div>
              <div className="space-y-2">
                <Label>Assigned Doctor</Label>
                <Input placeholder="Dr. Smith" defaultValue={editDialog?.doctor} />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select defaultValue={editDialog?.status || 'Stable'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="Stable">Stable</SelectItem>
                    <SelectItem value="Recovering">Recovering</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Diagnosis / Reason for Admission</Label>
                <Textarea placeholder="Brief diagnosis or reason for admission..." rows={3} defaultValue={editDialog?.diagnosis} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setAddDialog(false); setEditDialog(null); }}>
                Cancel
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600">
                {editDialog ? 'Update Patient' : 'Admit Patient'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Discharge Confirmation Dialog */}
        <Dialog open={!!dischargeDialog} onOpenChange={() => setDischargeDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Discharge Patient?</DialogTitle>
              <DialogDescription>
                Are you sure you want to discharge {dischargeDialog?.name}? 
                Please ensure all medical procedures are complete and discharge summary is prepared.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDischargeDialog(null)}>
                Cancel
              </Button>
              <Button className="bg-green-500 hover:bg-green-600" onClick={() => setDischargeDialog(null)}>
                Discharge Patient
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}

export default PatientsPage
