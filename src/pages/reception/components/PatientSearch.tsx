import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Search,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Shield,
  FileText,
  Eye,
  Edit,
  X,
  Filter
} from 'lucide-react';
import { Patient } from '../types';

interface PatientSearchProps {
  onClose?: () => void;
}

const PatientSearch: React.FC<PatientSearchProps> = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock patient data
  const mockPatients: Patient[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Smith',
      fullName: 'John Smith',
      dateOfBirth: '1985-03-15',
      age: 39,
      gender: 'Male',
      phone: '+1-555-0101',
      email: 'john.smith@email.com',
      address: '123 Main St, Springfield, IL 62701',
      emergencyContact: {
        name: 'Jane Smith',
        phone: '+1-555-0102',
        relationship: 'Spouse'
      },
      insurance: {
        provider: 'Blue Cross Blue Shield',
        policyNumber: 'BCBS123456789',
        groupNumber: 'GRP001',
        status: 'Active',
        copay: '$25'
      },
      registrationDate: '2024-01-15',
      lastVisit: '2024-11-20',
      status: 'Active',
      medicalRecordNumber: 'MRN001234'
    },
    {
      id: '2',
      firstName: 'Sarah',
      lastName: 'Johnson',
      fullName: 'Sarah Johnson',
      dateOfBirth: '1992-07-22',
      age: 32,
      gender: 'Female',
      phone: '+1-555-0103',
      email: 'sarah.johnson@email.com',
      address: '456 Oak Ave, Springfield, IL 62702',
      emergencyContact: {
        name: 'Michael Johnson',
        phone: '+1-555-0104',
        relationship: 'Husband'
      },
      insurance: {
        provider: 'Aetna',
        policyNumber: 'AET987654321',
        status: 'Active',
        copay: '$30'
      },
      registrationDate: '2024-02-10',
      lastVisit: '2024-12-20',
      status: 'Active',
      medicalRecordNumber: 'MRN001235'
    },
    {
      id: '3',
      firstName: 'Michael',
      lastName: 'Brown',
      fullName: 'Michael Brown',
      dateOfBirth: '1978-11-08',
      age: 46,
      gender: 'Male',
      phone: '+1-555-0105',
      email: 'michael.brown@email.com',
      address: '789 Pine St, Springfield, IL 62703',
      emergencyContact: {
        name: 'Lisa Brown',
        phone: '+1-555-0106',
        relationship: 'Wife'
      },
      insurance: {
        provider: 'Cigna',
        policyNumber: 'CIG456789123',
        status: 'Pending',
        copay: '$20'
      },
      registrationDate: '2024-03-05',
      lastVisit: '2024-12-18',
      status: 'Active',
      medicalRecordNumber: 'MRN001236'
    },
    {
      id: '4',
      firstName: 'Emily',
      lastName: 'Davis',
      fullName: 'Emily Davis',
      dateOfBirth: '1995-05-12',
      age: 29,
      gender: 'Female',
      phone: '+1-555-0107',
      email: 'emily.davis@email.com',
      address: '321 Elm St, Springfield, IL 62704',
      emergencyContact: {
        name: 'Robert Davis',
        phone: '+1-555-0108',
        relationship: 'Father'
      },
      insurance: {
        provider: 'UnitedHealthcare',
        policyNumber: 'UHC789123456',
        status: 'Active',
        copay: '$35'
      },
      registrationDate: '2024-04-12',
      status: 'Active',
      medicalRecordNumber: 'MRN001237'
    },
    {
      id: '5',
      firstName: 'David',
      lastName: 'Wilson',
      fullName: 'David Wilson',
      dateOfBirth: '1960-09-30',
      age: 64,
      gender: 'Male',
      phone: '+1-555-0109',
      address: '654 Maple Dr, Springfield, IL 62705',
      emergencyContact: {
        name: 'Mary Wilson',
        phone: '+1-555-0110',
        relationship: 'Wife'
      },
      insurance: {
        provider: 'Medicare',
        policyNumber: 'MED123456789',
        status: 'Active',
        copay: '$15'
      },
      registrationDate: '2024-05-20',
      lastVisit: '2024-12-15',
      status: 'Active',
      medicalRecordNumber: 'MRN001238'
    }
  ];

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const results = mockPatients.filter(patient => 
      patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm) ||
      patient.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.medicalRecordNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    setSearchResults(results);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Inactive': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getInsuranceStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Inactive': return 'bg-red-100 text-red-800 border-red-200';
      case 'Expired': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleViewDetails = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleEditPatient = (patient: Patient) => {
    console.log('Editing patient:', patient.fullName);
    alert(`Opening edit form for ${patient.fullName}...`);
  };

  const handleBookAppointment = (patient: Patient) => {
    console.log('Booking appointment for:', patient.fullName);
    alert(`Opening appointment booking for ${patient.fullName}...`);
  };

  const handleCallPatient = (phone: string) => {
    console.log('Calling patient:', phone);
    alert(`Calling ${phone}...`);
  };

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Search className="w-5 h-5" />
            Patient Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, phone, email, or MRN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Search'}
            </Button>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            Search by patient name, phone number, email address, or medical record number
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Search Results ({searchResults.length})</span>
              <Button variant="outline" size="sm" onClick={() => setSearchResults([])}>
                <X className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {searchResults.map((patient) => (
                <Card key={patient.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium text-foreground">
                            {patient.fullName}
                          </h4>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getStatusColor(patient.status)}`}
                          >
                            {patient.status}
                          </Badge>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getInsuranceStatusColor(patient.insurance.status)}`}
                          >
                            Insurance: {patient.insurance.status}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>MRN: {patient.medicalRecordNumber}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>DOB: {patient.dateOfBirth} (Age {patient.age})</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4" />
                              <span>{patient.phone}</span>
                            </div>
                          </div>
                          <div className="space-y-1">
                            {patient.email && (
                              <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>{patient.email}</span>
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <Shield className="w-4 h-4" />
                              <span>{patient.insurance.provider}</span>
                            </div>
                            {patient.lastVisit && (
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>Last visit: {patient.lastVisit}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 ml-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleViewDetails(patient)}
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Patient Details</DialogTitle>
                              <DialogDescription>
                                Complete information for {patient.fullName}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedPatient && (
                              <div className="space-y-6">
                                {/* Personal Information */}
                                <div>
                                  <h3 className="font-medium mb-3 flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    Personal Information
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium">Full Name:</span>
                                      <p>{selectedPatient.fullName}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Gender:</span>
                                      <p>{selectedPatient.gender}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Date of Birth:</span>
                                      <p>{selectedPatient.dateOfBirth} (Age {selectedPatient.age})</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">MRN:</span>
                                      <p>{selectedPatient.medicalRecordNumber}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Contact Information */}
                                <div>
                                  <h3 className="font-medium mb-3 flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    Contact Information
                                  </h3>
                                  <div className="grid grid-cols-1 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium">Phone:</span>
                                      <p className="flex items-center gap-2">
                                        {selectedPatient.phone}
                                        <Button 
                                          variant="outline" 
                                          size="sm"
                                          onClick={() => handleCallPatient(selectedPatient.phone)}
                                        >
                                          Call
                                        </Button>
                                      </p>
                                    </div>
                                    {selectedPatient.email && (
                                      <div>
                                        <span className="font-medium">Email:</span>
                                        <p>{selectedPatient.email}</p>
                                      </div>
                                    )}
                                    <div>
                                      <span className="font-medium">Address:</span>
                                      <p>{selectedPatient.address}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Emergency Contact */}
                                <div>
                                  <h3 className="font-medium mb-3 flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    Emergency Contact
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium">Name:</span>
                                      <p>{selectedPatient.emergencyContact.name}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Relationship:</span>
                                      <p>{selectedPatient.emergencyContact.relationship}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Phone:</span>
                                      <p>{selectedPatient.emergencyContact.phone}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Insurance Information */}
                                <div>
                                  <h3 className="font-medium mb-3 flex items-center gap-2">
                                    <Shield className="w-4 h-4" />
                                    Insurance Information
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium">Provider:</span>
                                      <p>{selectedPatient.insurance.provider}</p>
                                    </div>
                                    <div>
                                      <span className="font-medium">Status:</span>
                                      <Badge 
                                        variant="outline" 
                                        className={getInsuranceStatusColor(selectedPatient.insurance.status)}
                                      >
                                        {selectedPatient.insurance.status}
                                      </Badge>
                                    </div>
                                    <div>
                                      <span className="font-medium">Policy Number:</span>
                                      <p>{selectedPatient.insurance.policyNumber}</p>
                                    </div>
                                    {selectedPatient.insurance.groupNumber && (
                                      <div>
                                        <span className="font-medium">Group Number:</span>
                                        <p>{selectedPatient.insurance.groupNumber}</p>
                                      </div>
                                    )}
                                    {selectedPatient.insurance.copay && (
                                      <div>
                                        <span className="font-medium">Copay:</span>
                                        <p>{selectedPatient.insurance.copay}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Registration Information */}
                                <div>
                                  <h3 className="font-medium mb-3 flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    Registration Information
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium">Registration Date:</span>
                                      <p>{selectedPatient.registrationDate}</p>
                                    </div>
                                    {selectedPatient.lastVisit && (
                                      <div>
                                        <span className="font-medium">Last Visit:</span>
                                        <p>{selectedPatient.lastVisit}</p>
                                      </div>
                                    )}
                                    <div>
                                      <span className="font-medium">Status:</span>
                                      <Badge 
                                        variant="outline" 
                                        className={getStatusColor(selectedPatient.status)}
                                      >
                                        {selectedPatient.status}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2 pt-4 border-t">
                                  <Button onClick={() => handleEditPatient(selectedPatient)}>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Patient
                                  </Button>
                                  <Button variant="outline" onClick={() => handleBookAppointment(selectedPatient)}>
                                    <Calendar className="w-4 h-4 mr-2" />
                                    Book Appointment
                                  </Button>
                                  <Button variant="outline" onClick={() => handleCallPatient(selectedPatient.phone)}>
                                    <Phone className="w-4 h-4 mr-2" />
                                    Call Patient
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditPatient(patient)}
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>

                        <Button 
                          variant="default" 
                          size="sm"
                          onClick={() => handleBookAppointment(patient)}
                        >
                          <Calendar className="w-3 h-3 mr-1" />
                          Book
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Results */}
      {searchTerm && searchResults.length === 0 && !isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No patients found matching "{searchTerm}"</p>
            <Button variant="outline">
              <User className="w-4 h-4 mr-2" />
              Register New Patient
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Close Button */}
      {onClose && (
        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
        </div>
      )}
    </div>
  );
};

export default PatientSearch;