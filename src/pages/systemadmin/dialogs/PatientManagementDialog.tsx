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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Heart, 
  Activity,
  FileText,
  Plus,
  Edit,
  Eye,
  Search
} from 'lucide-react';

interface PatientManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Patient {
  id: string;
  patientId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email?: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  bloodType: string;
  allergies: string[];
  medicalHistory: string[];
  currentMedications: string[];
  insuranceProvider?: string;
  insuranceNumber?: string;
  registrationDate: string;
  lastVisit?: string;
  status: 'active' | 'inactive' | 'deceased';
  profileImage?: string;
}

interface MedicalRecord {
  id: string;
  patientId: string;
  date: string;
  doctorName: string;
  department: string;
  diagnosis: string;
  treatment: string;
  prescription: string;
  notes: string;
  followUpDate?: string;
}

const SAMPLE_PATIENTS: Patient[] = [
  {
    id: '1',
    patientId: 'PAT-2024-001',
    firstName: 'Almaz',
    lastName: 'Tadesse',
    dateOfBirth: '1985-03-15',
    gender: 'female',
    phone: '+251-911-123456',
    email: 'almaz.tadesse@email.com',
    address: 'Addis Ababa, Ethiopia',
    emergencyContact: 'Bekele Tadesse',
    emergencyPhone: '+251-911-654321',
    bloodType: 'O+',
    allergies: ['Penicillin'],
    medicalHistory: ['Hypertension', 'Diabetes Type 2'],
    currentMedications: ['Metformin', 'Lisinopril'],
    insuranceProvider: 'Ethiopian Insurance Corporation',
    insuranceNumber: 'EIC-2024-001',
    registrationDate: '2024-01-15',
    lastVisit: '2024-12-20',
    status: 'active'
  },
  {
    id: '2',
    patientId: 'PAT-2024-002',
    firstName: 'Dawit',
    lastName: 'Mekonnen',
    dateOfBirth: '1992-07-22',
    gender: 'male',
    phone: '+251-911-789012',
    address: 'Bahir Dar, Ethiopia',
    emergencyContact: 'Hanna Mekonnen',
    emergencyPhone: '+251-911-345678',
    bloodType: 'A+',
    allergies: [],
    medicalHistory: [],
    currentMedications: [],
    registrationDate: '2024-02-10',
    lastVisit: '2024-12-18',
    status: 'active'
  }
];

const SAMPLE_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: '1',
    patientId: '1',
    date: '2024-12-20',
    doctorName: 'Dr. Yohannes Alemayehu',
    department: 'Internal Medicine',
    diagnosis: 'Diabetes Type 2 - Follow up',
    treatment: 'Medication adjustment, dietary counseling',
    prescription: 'Metformin 500mg twice daily, Lisinopril 10mg once daily',
    notes: 'Blood sugar levels improved. Continue current medication.',
    followUpDate: '2025-01-20'
  },
  {
    id: '2',
    patientId: '2',
    date: '2024-12-18',
    doctorName: 'Dr. Meron Haile',
    department: 'General Practice',
    diagnosis: 'Annual Health Checkup',
    treatment: 'Routine examination, blood tests ordered',
    prescription: 'Multivitamin supplement',
    notes: 'Overall health good. Recommended regular exercise.',
    followUpDate: '2025-12-18'
  }
];

export function PatientManagementDialog({ open, onOpenChange }: PatientManagementDialogProps) {
  const [patients, setPatients] = useState<Patient[]>(SAMPLE_PATIENTS);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(SAMPLE_MEDICAL_RECORDS);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingPatient, setIsAddingPatient] = useState(false);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'male',
    phone: '',
    email: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    bloodType: '',
    allergies: [],
    medicalHistory: [],
    currentMedications: [],
    status: 'active'
  });

  const filteredPatients = patients.filter(patient =>
    patient.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery)
  );

  const getPatientMedicalRecords = (patientId: string) => {
    return medicalRecords.filter(record => record.patientId === patientId);
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleAddPatient = () => {
    const patient: Patient = {
      ...newPatient,
      id: Date.now().toString(),
      patientId: `PAT-2024-${String(patients.length + 1).padStart(3, '0')}`,
      registrationDate: new Date().toISOString().split('T')[0],
      allergies: newPatient.allergies || [],
      medicalHistory: newPatient.medicalHistory || [],
      currentMedications: newPatient.currentMedications || [],
    } as Patient;
    
    setPatients([...patients, patient]);
    setNewPatient({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: 'male',
      phone: '',
      email: '',
      address: '',
      emergencyContact: '',
      emergencyPhone: '',
      bloodType: '',
      allergies: [],
      medicalHistory: [],
      currentMedications: [],
      status: 'active'
    });
    setIsAddingPatient(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Patient Management System</DialogTitle>
          <DialogDescription>
            Comprehensive patient records, medical history, and healthcare management.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="patients" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="patients">Patient Directory</TabsTrigger>
            <TabsTrigger value="records">Medical Records</TabsTrigger>
            <TabsTrigger value="add">Add Patient</TabsTrigger>
          </TabsList>

          {/* Patient Directory */}
          <TabsContent value="patients" className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search patients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Badge variant="secondary">{filteredPatients.length} patients</Badge>
              </div>
              <Button onClick={() => setIsAddingPatient(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Patient
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Patient List */}
              <Card>
                <CardHeader>
                  <CardTitle>Patient Directory</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredPatients.map(patient => (
                      <div
                        key={patient.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          selectedPatient?.id === patient.id ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                        }`}
                        onClick={() => setSelectedPatient(patient)}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            {patient.profileImage ? (
                              <AvatarImage src={patient.profileImage} alt={patient.firstName} />
                            ) : (
                              <AvatarFallback>
                                {patient.firstName[0]}{patient.lastName[0]}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{patient.firstName} {patient.lastName}</h4>
                              <Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>
                                {patient.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{patient.patientId}</p>
                            <p className="text-xs text-muted-foreground">
                              Age: {calculateAge(patient.dateOfBirth)} • {patient.phone}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Patient Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Patient Details</CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedPatient ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16">
                          {selectedPatient.profileImage ? (
                            <AvatarImage src={selectedPatient.profileImage} alt={selectedPatient.firstName} />
                          ) : (
                            <AvatarFallback className="text-lg">
                              {selectedPatient.firstName[0]}{selectedPatient.lastName[0]}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold">
                            {selectedPatient.firstName} {selectedPatient.lastName}
                          </h3>
                          <p className="text-muted-foreground">{selectedPatient.patientId}</p>
                          <Badge variant={selectedPatient.status === 'active' ? 'default' : 'secondary'}>
                            {selectedPatient.status}
                          </Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>Age: {calculateAge(selectedPatient.dateOfBirth)} years</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Gender: {selectedPatient.gender}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            <span>{selectedPatient.phone}</span>
                          </div>
                          {selectedPatient.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4" />
                              <span>{selectedPatient.email}</span>
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Heart className="w-4 h-4" />
                            <span>Blood Type: {selectedPatient.bloodType}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{selectedPatient.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4" />
                            <span>Last Visit: {selectedPatient.lastVisit || 'Never'}</span>
                          </div>
                        </div>
                      </div>

                      {selectedPatient.allergies.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Allergies</h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedPatient.allergies.map(allergy => (
                              <Badge key={allergy} variant="destructive">{allergy}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedPatient.currentMedications.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Current Medications</h4>
                          <div className="flex flex-wrap gap-1">
                            {selectedPatient.currentMedications.map(medication => (
                              <Badge key={medication} variant="outline">{medication}</Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button size="sm" variant="outline">
                          <FileText className="w-3 h-3 mr-1" />
                          Medical Records
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-muted-foreground py-8">
                      <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Select a patient to view details</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Medical Records */}
          <TabsContent value="records" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Medical Records</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {selectedPatient 
                    ? `Medical history for ${selectedPatient.firstName} ${selectedPatient.lastName}`
                    : 'Select a patient to view medical records'
                  }
                </p>
              </CardHeader>
              <CardContent>
                {selectedPatient ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Doctor</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Diagnosis</TableHead>
                        <TableHead>Treatment</TableHead>
                        <TableHead>Follow-up</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getPatientMedicalRecords(selectedPatient.id).map(record => (
                        <TableRow key={record.id}>
                          <TableCell>{record.date}</TableCell>
                          <TableCell>{record.doctorName}</TableCell>
                          <TableCell>{record.department}</TableCell>
                          <TableCell>{record.diagnosis}</TableCell>
                          <TableCell className="max-w-xs truncate">{record.treatment}</TableCell>
                          <TableCell>{record.followUpDate || 'None'}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Eye className="w-3 h-3" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Select a patient to view medical records</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add Patient */}
          <TabsContent value="add" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Add New Patient</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Register a new patient in the system
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={newPatient.firstName}
                      onChange={(e) => setNewPatient({...newPatient, firstName: e.target.value})}
                      placeholder="e.g., Almaz"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={newPatient.lastName}
                      onChange={(e) => setNewPatient({...newPatient, lastName: e.target.value})}
                      placeholder="e.g., Tadesse"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={newPatient.dateOfBirth}
                      onChange={(e) => setNewPatient({...newPatient, dateOfBirth: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={newPatient.gender} onValueChange={(value) => setNewPatient({...newPatient, gender: value as any})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={newPatient.phone}
                      onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                      placeholder="e.g., +251-911-123456"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newPatient.email}
                      onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                      placeholder="e.g., patient@email.com"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      value={newPatient.address}
                      onChange={(e) => setNewPatient({...newPatient, address: e.target.value})}
                      placeholder="Full address"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyContact">Emergency Contact *</Label>
                    <Input
                      id="emergencyContact"
                      value={newPatient.emergencyContact}
                      onChange={(e) => setNewPatient({...newPatient, emergencyContact: e.target.value})}
                      placeholder="Contact person name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emergencyPhone">Emergency Phone *</Label>
                    <Input
                      id="emergencyPhone"
                      value={newPatient.emergencyPhone}
                      onChange={(e) => setNewPatient({...newPatient, emergencyPhone: e.target.value})}
                      placeholder="Emergency contact phone"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Select value={newPatient.bloodType} onValueChange={(value) => setNewPatient({...newPatient, bloodType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="flex justify-end gap-2 mt-6">
                  <Button variant="outline" onClick={() => setNewPatient({
                    firstName: '',
                    lastName: '',
                    dateOfBirth: '',
                    gender: 'male',
                    phone: '',
                    email: '',
                    address: '',
                    emergencyContact: '',
                    emergencyPhone: '',
                    bloodType: '',
                    allergies: [],
                    medicalHistory: [],
                    currentMedications: [],
                    status: 'active'
                  })}>
                    Clear
                  </Button>
                  <Button 
                    onClick={handleAddPatient}
                    disabled={!newPatient.firstName || !newPatient.lastName || !newPatient.phone}
                  >
                    Add Patient
                  </Button>
                </div>
              </CardContent>
            </Card>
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