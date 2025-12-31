import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Trash2, Edit, Eye, Download, Star, Activity, Users, Clock, BarChart3, X, User } from 'lucide-react';
import { toast } from 'sonner';
import { mockApi } from '@/lib/mockData';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface Doctor {
  id: number;
  name: string;
  role: string;
  specialty: string;
  phone: string;
  email: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  availability: 'Available' | 'On Duty' | 'Off Duty';
  experience: string;
  patientsToday: number;
  avgConsultation: string;
  rating: number;
  nextAppointment?: string;
  photo?: string;
  schedule?: string;
}

const mockDoctors: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Ammor',
    role: 'Professor',
    specialty: 'Dermatology',
    phone: '+0123456789',
    email: 'ammor@gmail.com',
    department: 'Dermatology',
    status: 'Active',
    availability: 'On Duty',
    experience: '15 years',
    patientsToday: 12,
    avgConsultation: '25 min',
    rating: 4.8,
    nextAppointment: '02:30 PM',
    schedule: 'Mon-Fri, 9AM-5PM'
  },
  {
    id: 2,
    name: 'Dr. Khan',
    role: 'Medical Expert',
    specialty: 'Dermatology',
    phone: '+0123456789',
    email: 'khan@gmail.com',
    department: 'Dermatology',
    status: 'Active',
    availability: 'Available',
    experience: '10 years',
    patientsToday: 8,
    avgConsultation: '30 min',
    rating: 4.6,
    nextAppointment: '03:00 PM',
    schedule: 'Mon-Sat, 10AM-6PM'
  },
  {
    id: 3,
    name: 'Dr. Abdullah',
    role: 'Communicator',
    specialty: 'Neurology',
    phone: '+0123456789',
    email: 'abdullah@gmail.com',
    department: 'Neurology',
    status: 'On Leave',
    availability: 'Off Duty',
    experience: '8 years',
    patientsToday: 0,
    avgConsultation: '35 min',
    rating: 4.5,
    schedule: 'Mon-Fri, 8AM-4PM'
  },
  {
    id: 4,
    name: 'Dr. Alio',
    role: 'Collaborator',
    specialty: 'Family Medicine',
    phone: '+0123456789',
    email: 'ali@gmail.com',
    department: 'Family Medicine',
    status: 'Active',
    availability: 'On Duty',
    experience: '12 years',
    patientsToday: 15,
    avgConsultation: '20 min',
    rating: 4.9,
    nextAppointment: '01:45 PM',
    schedule: 'Tue-Sat, 9AM-5PM'
  },
];

const specialtyColors: Record<string, string> = {
  'Dermatology': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Neurology': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Family Medicine': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'Cardiology': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export default function DoctorsPage() {
  const token = useAuthStore((s) => s.token);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hoveredDoctor, setHoveredDoctor] = useState<Doctor | null>(null);
  const [viewDialog, setViewDialog] = useState<Doctor | null>(null);
  const [editDialog, setEditDialog] = useState<Doctor | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<Doctor | null>(null);

  // Fetch doctors from mock data
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const data = await mockApi.doctors.getAll();
        // Map backend data to match interface
        const mapped = data.map((d: any) => ({
          id: d._id,
          name: d.name,
          role: 'Doctor',
          specialty: d.specialization || 'General',
          phone: d.phone,
          email: d.email,
          department: d.department || 'General',
          status: d.status || 'Active',
          availability: d.availability || 'Available',
          experience: d.experience || '1 year',
          patientsToday: d.patientsToday || 0,
          avgConsultation: '30 min',
          rating: 4.5,
          photo: d.profileImage,
          schedule: d.shift || 'Mon-Fri, 9AM-5PM'
        }));
        setDoctors(mapped);
      } catch (error) {
        console.error('Error fetching doctors:', error);
        toast.error('Failed to load doctors');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = 
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.phone.includes(searchQuery);
    const matchesRole = roleFilter === 'all' || doctor.role === roleFilter;
    const matchesSpecialty = specialtyFilter === 'all' || doctor.specialty === specialtyFilter;
    const matchesStatus = statusFilter === 'all' || doctor.status === statusFilter;
    return matchesSearch && matchesRole && matchesSpecialty && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting doctors list as ${format.toUpperCase()}...`);
  };

  const handleAddDoctor = async (doctorData: any) => {
    try {
      await mockApi.doctors.create(doctorData);
      toast.success('Doctor added successfully!');
      // Refresh list
      const data = await mockApi.doctors.getAll();
      const mapped = data.map((d: any) => ({
        id: d._id,
        name: d.name,
        role: 'Doctor',
        specialty: d.specialization || 'General',
        phone: d.phone,
        email: d.email,
        department: d.department || 'General',
        status: d.status || 'Active',
        availability: d.availability || 'Available',
        experience: d.experience || '1 year',
        patientsToday: d.patientsToday || 0,
        avgConsultation: '30 min',
        rating: 4.5,
        photo: d.profileImage,
        schedule: d.shift || 'Mon-Fri, 9AM-5PM'
      }));
      setDoctors(mapped);
      setAddDialog(false);
    } catch (error) {
      toast.error('Failed to add doctor');
    }
  };

  const handleEditDoctor = async (id: number, doctorData: any) => {
    try {
      await mockApi.doctors.update(id.toString(), doctorData);
      toast.success('Doctor updated successfully!');
      // Refresh list
      const data = await mockApi.doctors.getAll();
      const mapped = data.map((d: any) => ({
        id: d._id,
        name: d.name,
        role: 'Doctor',
        specialty: d.specialization || 'General',
        phone: d.phone,
        email: d.email,
        department: d.department || 'General',
        status: d.status || 'Active',
        availability: d.availability || 'Available',
        experience: d.experience || '1 year',
        patientsToday: d.patientsToday || 0,
        avgConsultation: '30 min',
        rating: 4.5,
        photo: d.profileImage,
        schedule: d.shift || 'Mon-Fri, 9AM-5PM'
      }));
      setDoctors(mapped);
      setEditDialog(null);
    } catch (error) {
      toast.error('Failed to update doctor');
    }
  };

  const handleDeleteDoctor = async (id: number) => {
    if (!confirm('Delete this doctor?')) return;
    try {
      await mockApi.doctors.delete(id.toString());
      toast.success('Doctor deleted successfully!');
      setDoctors(doctors.filter(d => d.id !== id));
      setDeleteDialog(null);
    } catch (error) {
      toast.error('Failed to delete doctor');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading doctors...</p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Doctors Management</h1>
            <p className="text-sm text-muted-foreground">
              Showing {filteredDoctors.length} of {doctors.length} doctors
            </p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('pdf')}
              className="flex-1 sm:flex-none"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('excel')}
              className="flex-1 sm:flex-none"
            >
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
                <p className="text-xs text-muted-foreground">Total Doctors</p>
                <h3 className="text-2xl font-bold text-foreground">{doctors.length}</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">On Duty</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {doctors.filter(d => d.availability === 'On Duty').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">On Leave</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {doctors.filter(d => d.status === 'On Leave').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
                <h3 className="text-2xl font-bold text-foreground">4.7</h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="On Leave">On Leave</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-[150px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="Professor">Professor</SelectItem>
                  <SelectItem value="Medical Expert">Medical Expert</SelectItem>
                  <SelectItem value="Communicator">Communicator</SelectItem>
                  <SelectItem value="Collaborator">Collaborator</SelectItem>
                </SelectContent>
              </Select>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger className="w-full sm:w-[160px]">
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  <SelectItem value="Dermatology">Dermatology</SelectItem>
                  <SelectItem value="Neurology">Neurology</SelectItem>
                  <SelectItem value="Family Medicine">Family Medicine</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Doctor
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Role & Specialty
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Contact
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden xl:table-cell">
                    Performance
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredDoctors.map((doctor) => (
                  <tr
                    key={doctor.id}
                    className="border-b border-border hover:bg-muted/30 transition-colors relative group"
                    onMouseEnter={() => setHoveredDoctor(doctor)}
                    onMouseLeave={() => setHoveredDoctor(null)}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={doctor.photo} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {doctor.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{doctor.name}</p>
                          <p className="text-xs text-muted-foreground">{doctor.experience} exp</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <p className="text-sm text-foreground">{doctor.role}</p>
                      <Badge className={`mt-1 text-xs ${specialtyColors[doctor.specialty] || ''}`}>
                        {doctor.specialty}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <p className="text-sm text-muted-foreground">{doctor.phone}</p>
                      <p className="text-xs text-muted-foreground">{doctor.email}</p>
                    </td>
                    <td className="px-4 py-4 hidden xl:table-cell">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <Users className="w-3 h-3 text-cyan-500" />
                          <span className="text-foreground font-medium">{doctor.patientsToday}</span>
                          <span className="text-muted-foreground">patients today</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="text-foreground font-medium">{doctor.rating}</span>
                          <span className="text-muted-foreground">rating</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        <Badge 
                          variant={doctor.status === 'Active' ? 'default' : 'secondary'}
                          className={
                            doctor.status === 'Active' ? 'bg-green-500 hover:bg-green-600' :
                            doctor.status === 'On Leave' ? 'bg-yellow-500 hover:bg-yellow-600' :
                            'bg-gray-500 hover:bg-gray-600'
                          }
                        >
                          {doctor.status}
                        </Badge>
                        <span className={`text-xs font-medium ${
                          doctor.availability === 'On Duty' ? 'text-green-600 dark:text-green-400' :
                          doctor.availability === 'Available' ? 'text-blue-600 dark:text-blue-400' :
                          'text-gray-500'
                        }`}>
                          {doctor.availability}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-primary hover:text-primary/80 hover:bg-primary/10"
                              onClick={() => setViewDialog(doctor)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Profile</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-green-500 hover:text-green-600 hover:bg-green-500/10"
                              onClick={() => setEditDialog(doctor)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Information</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                              onClick={() => setDeleteDialog(doctor)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Doctor</TooltipContent>
                        </Tooltip>
                      </div>
                    </td>

                    {/* Hover Preview Card */}
                    {hoveredDoctor?.id === doctor.id && (
                      <td className="absolute left-full ml-2 top-0 z-50 hidden xl:block">
                        <Card className="w-72 p-4 shadow-2xl border-2 animate-in fade-in slide-in-from-left-2">
                          <div className="flex items-center gap-3 mb-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={doctor.photo} />
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {doctor.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground">{doctor.name}</p>
                              <p className="text-xs text-muted-foreground">{doctor.role}</p>
                            </div>
                          </div>
                          
                          <Separator className="my-3" />
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Availability:</span>
                              <Badge variant="outline" className={
                                doctor.availability === 'On Duty' ? 'border-green-500 text-green-600' :
                                doctor.availability === 'Available' ? 'border-blue-500 text-blue-600' :
                                'border-gray-500 text-gray-600'
                              }>
                                {doctor.availability}
                              </Badge>
                            </div>
                            {doctor.nextAppointment && (
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Next Appointment:</span>
                                <span className="font-medium text-foreground">{doctor.nextAppointment}</span>
                              </div>
                            )}
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Patients Today:</span>
                              <span className="font-medium text-cyan-600">{doctor.patientsToday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Avg Consultation:</span>
                              <span className="font-medium text-foreground">{doctor.avgConsultation}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Rating:</span>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span className="font-medium text-foreground">{doctor.rating}</span>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Profile Dialog */}
        <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Doctor Profile</DialogTitle>
              <DialogDescription>Complete information and performance statistics</DialogDescription>
            </DialogHeader>
            {viewDialog && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={viewDialog.photo} />
                    <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                      {viewDialog.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground">{viewDialog.name}</h3>
                    <p className="text-muted-foreground">{viewDialog.role} • {viewDialog.experience} experience</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={specialtyColors[viewDialog.specialty]}>{viewDialog.specialty}</Badge>
                      <Badge variant="outline">{viewDialog.department}</Badge>
                    </div>
                  </div>
                  <Badge className={
                    viewDialog.status === 'Active' ? 'bg-green-500' :
                    viewDialog.status === 'On Leave' ? 'bg-yellow-500' : 'bg-gray-500'
                  }>
                    {viewDialog.status}
                  </Badge>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-8 h-8 text-cyan-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.patientsToday}</p>
                        <p className="text-xs text-muted-foreground">Patients Today</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-8 h-8 text-orange-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.avgConsultation}</p>
                        <p className="text-xs text-muted-foreground">Avg Consultation</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.rating}</p>
                        <p className="text-xs text-muted-foreground">Patient Rating</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Activity className="w-8 h-8 text-green-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.availability}</p>
                        <p className="text-xs text-muted-foreground">Current Status</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Contact Information</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">{viewDialog.phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">{viewDialog.email}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Schedule</h4>
                  <p className="text-sm text-muted-foreground">{viewDialog.schedule}</p>
                  {viewDialog.nextAppointment && (
                    <p className="text-sm">
                      <span className="text-muted-foreground">Next Appointment: </span>
                      <span className="font-medium text-foreground">{viewDialog.nextAppointment}</span>
                    </p>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Add/Edit Doctor Dialog */}
        <Dialog open={addDialog || !!editDialog} onOpenChange={() => { setAddDialog(false); setEditDialog(null); }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editDialog ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle>
              <DialogDescription>
                {editDialog ? 'Update doctor information' : 'Register a new doctor in the system'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input placeholder="Dr. John Smith" defaultValue={editDialog?.name} />
              </div>
              <div className="space-y-2">
                <Label>Specialty *</Label>
                <Select defaultValue={editDialog?.specialty || 'dermatology'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="family">Family Medicine</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Role *</Label>
                <Select defaultValue={editDialog?.role || 'consultant'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professor">Professor</SelectItem>
                    <SelectItem value="consultant">Consultant</SelectItem>
                    <SelectItem value="specialist">Specialist</SelectItem>
                    <SelectItem value="resident">Resident</SelectItem>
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
                    <SelectItem value="dermatology">Dermatology</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="family">Family Medicine</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input placeholder="+1234567890" defaultValue={editDialog?.phone} />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input type="email" placeholder="doctor@hospital.com" defaultValue={editDialog?.email} />
              </div>
              <div className="space-y-2">
                <Label>Experience</Label>
                <Input placeholder="10 years" defaultValue={editDialog?.experience} />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select defaultValue={editDialog?.status || 'Active'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Schedule</Label>
                <Input placeholder="Mon-Fri, 9AM-5PM" defaultValue={editDialog?.schedule} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Notes (Optional)</Label>
                <Textarea placeholder="Additional notes about the doctor..." rows={3} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setAddDialog(false); setEditDialog(null); }}>
                Cancel
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                {editDialog ? 'Update Doctor' : 'Add Doctor'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Doctor?</DialogTitle>
              <DialogDescription>
                Are you sure you want to remove {deleteDialog?.name} from the system? 
                This action will archive the doctor's data for historical records.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialog(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => deleteDialog && handleDeleteDoctor(deleteDialog.id)}>
                Delete Doctor
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}
