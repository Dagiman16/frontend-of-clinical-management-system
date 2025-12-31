import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Calendar } from '@/components/ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Stethoscope, 
  MapPin,
  Phone,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';

interface AppointmentManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Appointment {
  id: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  time: string;
  duration: number; // in minutes
  type: 'consultation' | 'follow_up' | 'emergency' | 'surgery' | 'checkup';
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  reason: string;
  notes?: string;
  roomNumber?: string;
  createdAt: string;
  updatedAt: string;
}

interface Doctor {
  id: string;
  name: string;
  department: string;
  specialization: string;
  availableSlots: string[];
}

interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

const SAMPLE_DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Yohannes Alemayehu',
    department: 'Internal Medicine',
    specialization: 'Cardiology',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
  },
  {
    id: '2',
    name: 'Dr. Meron Haile',
    department: 'General Practice',
    specialization: 'Family Medicine',
    availableSlots: ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
  },
  {
    id: '3',
    name: 'Dr. Tadesse Bekele',
    department: 'Pediatrics',
    specialization: 'Child Health',
    availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00']
  }
];

const SAMPLE_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    appointmentId: 'APT-2024-001',
    patientId: '1',
    patientName: 'Almaz Tadesse',
    patientPhone: '+251-911-123456',
    doctorId: '1',
    doctorName: 'Dr. Yohannes Alemayehu',
    department: 'Internal Medicine',
    date: '2024-12-25',
    time: '10:00',
    duration: 30,
    type: 'follow_up',
    status: 'scheduled',
    priority: 'medium',
    reason: 'Diabetes follow-up appointment',
    notes: 'Patient needs blood sugar level check',
    roomNumber: 'Room 201',
    createdAt: '2024-12-20T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z'
  },
  {
    id: '2',
    appointmentId: 'APT-2024-002',
    patientId: '2',
    patientName: 'Dawit Mekonnen',
    patientPhone: '+251-911-789012',
    doctorId: '2',
    doctorName: 'Dr. Meron Haile',
    department: 'General Practice',
    date: '2024-12-25',
    time: '14:00',
    duration: 20,
    type: 'consultation',
    status: 'confirmed',
    priority: 'low',
    reason: 'General health consultation',
    roomNumber: 'Room 105',
    createdAt: '2024-12-18T14:00:00Z',
    updatedAt: '2024-12-20T09:00:00Z'
  },
  {
    id: '3',
    appointmentId: 'APT-2024-003',
    patientId: '3',
    patientName: 'Sara Ahmed',
    patientPhone: '+251-911-456789',
    doctorId: '3',
    doctorName: 'Dr. Tadesse Bekele',
    department: 'Pediatrics',
    date: '2024-12-24',
    time: '11:00',
    duration: 25,
    type: 'checkup',
    status: 'completed',
    priority: 'medium',
    reason: 'Child routine checkup',
    notes: 'Vaccination due next month',
    roomNumber: 'Room 301',
    createdAt: '2024-12-15T11:00:00Z',
    updatedAt: '2024-12-24T11:30:00Z'
  }
];

const DEPARTMENTS = [
  'Internal Medicine',
  'General Practice', 
  'Pediatrics',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Gynecology',
  'Surgery',
  'Emergency',
  'Radiology'
];

export function AppointmentManagementDialog({ open, onOpenChange }: AppointmentManagementDialogProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(SAMPLE_APPOINTMENTS);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [isScheduling, setIsScheduling] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    patientPhone: '',
    doctorId: '',
    department: '',
    date: '',
    time: '',
    type: 'consultation' as const,
    priority: 'medium' as const,
    reason: '',
    notes: ''
  });

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = 
      appointment.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.appointmentId.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || appointment.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const getAppointmentsByDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return appointments.filter(apt => apt.date === dateString);
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'no_show': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: Appointment['priority']) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const generateTimeSlots = (doctor: Doctor, date: string): TimeSlot[] => {
    const dayAppointments = appointments.filter(apt => 
      apt.doctorId === doctor.id && apt.date === date
    );
    
    return doctor.availableSlots.map(time => ({
      time,
      available: !dayAppointments.some(apt => apt.time === time),
      appointmentId: dayAppointments.find(apt => apt.time === time)?.id
    }));
  };

  const handleScheduleAppointment = () => {
    const appointment: Appointment = {
      id: Date.now().toString(),
      appointmentId: `APT-2024-${String(appointments.length + 1).padStart(3, '0')}`,
      patientId: Date.now().toString(),
      patientName: newAppointment.patientName,
      patientPhone: newAppointment.patientPhone,
      doctorId: newAppointment.doctorId,
      doctorName: SAMPLE_DOCTORS.find(d => d.id === newAppointment.doctorId)?.name || '',
      department: newAppointment.department,
      date: newAppointment.date,
      time: newAppointment.time,
      duration: 30,
      type: newAppointment.type,
      status: 'scheduled',
      priority: newAppointment.priority,
      reason: newAppointment.reason,
      notes: newAppointment.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setAppointments([...appointments, appointment]);
    setNewAppointment({
      patientName: '',
      patientPhone: '',
      doctorId: '',
      department: '',
      date: '',
      time: '',
      type: 'consultation',
      priority: 'medium',
      reason: '',
      notes: ''
    });
    setIsScheduling(false);
    setSelectedDoctor(null);
  };

  const updateAppointmentStatus = (appointmentId: string, status: Appointment['status']) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status, updatedAt: new Date().toISOString() }
        : apt
    ));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Appointment Management System</DialogTitle>
          <DialogDescription>
            Schedule, manage, and track patient appointments across all departments.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="appointments" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="appointments">All Appointments</TabsTrigger>
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="schedule">Schedule New</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* All Appointments */}
          <TabsContent value="appointments" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search appointments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="no_show">No Show</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {DEPARTMENTS.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Badge variant="secondary">{filteredAppointments.length} appointments</Badge>
              </div>
              <Button onClick={() => setIsScheduling(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Appointment ID</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAppointments.map(appointment => (
                      <TableRow key={appointment.id}>
                        <TableCell className="font-medium">{appointment.appointmentId}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{appointment.patientName}</div>
                            <div className="text-sm text-muted-foreground">{appointment.patientPhone}</div>
                          </div>
                        </TableCell>
                        <TableCell>{appointment.doctorName}</TableCell>
                        <TableCell>{appointment.department}</TableCell>
                        <TableCell>
                          <div>
                            <div className="flex items-center gap-1">
                              <CalendarIcon className="w-3 h-3" />
                              {appointment.date}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              {appointment.time}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{appointment.type.replace('_', ' ')}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(appointment.status)}>
                            {appointment.status.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(appointment.priority)}>
                            {appointment.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {appointment.status === 'scheduled' && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                              >
                                <CheckCircle className="w-3 h-3" />
                              </Button>
                            )}
                            {appointment.status === 'confirmed' && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updateAppointmentStatus(appointment.id, 'in_progress')}
                              >
                                <Clock className="w-3 h-3" />
                              </Button>
                            )}
                            {appointment.status === 'in_progress' && (
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                              >
                                <CheckCircle className="w-3 h-3" />
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                            >
                              <XCircle className="w-3 h-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calendar View */}
          <TabsContent value="calendar" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Calendar</CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>
                    Appointments for {selectedDate.toLocaleDateString()}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {getAppointmentsByDate(selectedDate).length > 0 ? (
                      getAppointmentsByDate(selectedDate).map(appointment => (
                        <div key={appointment.id} className="p-3 border rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span className="font-medium">{appointment.time}</span>
                                <Badge className={getStatusColor(appointment.status)}>
                                  {appointment.status}
                                </Badge>
                              </div>
                              <div className="mt-1">
                                <p className="font-medium">{appointment.patientName}</p>
                                <p className="text-sm text-muted-foreground">
                                  {appointment.doctorName} • {appointment.department}
                                </p>
                                <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                              </div>
                            </div>
                            <div className="flex gap-1">
                              <Button size="sm" variant="outline">
                                <Edit className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-muted-foreground py-8">
                        <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No appointments scheduled for this date</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Schedule New */}
          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Schedule New Appointment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="patientName">Patient Name *</Label>
                    <Input
                      id="patientName"
                      value={newAppointment.patientName}
                      onChange={(e) => setNewAppointment({...newAppointment, patientName: e.target.value})}
                      placeholder="Enter patient name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patientPhone">Patient Phone *</Label>
                    <Input
                      id="patientPhone"
                      value={newAppointment.patientPhone}
                      onChange={(e) => setNewAppointment({...newAppointment, patientPhone: e.target.value})}
                      placeholder="e.g., +251-911-123456"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Department *</Label>
                    <Select 
                      value={newAppointment.department} 
                      onValueChange={(value) => {
                        setNewAppointment({...newAppointment, department: value, doctorId: ''});
                        setSelectedDoctor(null);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {DEPARTMENTS.map(dept => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="doctor">Doctor *</Label>
                    <Select 
                      value={newAppointment.doctorId} 
                      onValueChange={(value) => {
                        setNewAppointment({...newAppointment, doctorId: value});
                        setSelectedDoctor(SAMPLE_DOCTORS.find(d => d.id === value) || null);
                      }}
                      disabled={!newAppointment.department}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        {SAMPLE_DOCTORS
                          .filter(doctor => doctor.department === newAppointment.department)
                          .map(doctor => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              {doctor.name} - {doctor.specialization}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="appointmentDate">Date *</Label>
                    <Input
                      id="appointmentDate"
                      type="date"
                      value={newAppointment.date}
                      onChange={(e) => setNewAppointment({...newAppointment, date: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="appointmentTime">Time *</Label>
                    <Select 
                      value={newAppointment.time} 
                      onValueChange={(value) => setNewAppointment({...newAppointment, time: value})}
                      disabled={!selectedDoctor || !newAppointment.date}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {selectedDoctor && newAppointment.date && 
                          generateTimeSlots(selectedDoctor, newAppointment.date)
                            .filter(slot => slot.available)
                            .map(slot => (
                              <SelectItem key={slot.time} value={slot.time}>
                                {slot.time}
                              </SelectItem>
                            ))
                        }
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="appointmentType">Appointment Type *</Label>
                    <Select 
                      value={newAppointment.type} 
                      onValueChange={(value) => setNewAppointment({...newAppointment, type: value as any})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consultation">Consultation</SelectItem>
                        <SelectItem value="follow_up">Follow Up</SelectItem>
                        <SelectItem value="checkup">Checkup</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="surgery">Surgery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority *</Label>
                    <Select 
                      value={newAppointment.priority} 
                      onValueChange={(value) => setNewAppointment({...newAppointment, priority: value as any})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Visit *</Label>
                  <Input
                    id="reason"
                    value={newAppointment.reason}
                    onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                    placeholder="Brief description of the visit reason"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={newAppointment.notes}
                    onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
                    placeholder="Any additional notes or special requirements"
                    rows={3}
                  />
                </div>
                
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => {
                    setNewAppointment({
                      patientName: '',
                      patientPhone: '',
                      doctorId: '',
                      department: '',
                      date: '',
                      time: '',
                      type: 'consultation',
                      priority: 'medium',
                      reason: '',
                      notes: ''
                    });
                    setSelectedDoctor(null);
                  }}>
                    Clear
                  </Button>
                  <Button 
                    onClick={handleScheduleAppointment}
                    disabled={!newAppointment.patientName || !newAppointment.patientPhone || !newAppointment.doctorId || !newAppointment.date || !newAppointment.time || !newAppointment.reason}
                  >
                    Schedule Appointment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Total Appointments</p>
                      <p className="text-2xl font-bold">{appointments.length}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Completed</p>
                      <p className="text-2xl font-bold">
                        {appointments.filter(apt => apt.status === 'completed').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-yellow-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Scheduled</p>
                      <p className="text-2xl font-bold">
                        {appointments.filter(apt => apt.status === 'scheduled' || apt.status === 'confirmed').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <div>
                      <p className="text-sm text-muted-foreground">Cancelled</p>
                      <p className="text-2xl font-bold">
                        {appointments.filter(apt => apt.status === 'cancelled' || apt.status === 'no_show').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}