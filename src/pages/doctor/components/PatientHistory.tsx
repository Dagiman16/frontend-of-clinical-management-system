import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  User,
  Calendar,
  FileText,
  Pill,
  TestTube,
  Heart,
  AlertTriangle,
  Eye,
  Search,
  Filter,
  Download,
  Plus
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface PatientRecord {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  patientId: string;
  lastVisit: string;
  totalVisits: number;
  chronicConditions: string[];
  allergies: string[];
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  visits: {
    id: string;
    date: string;
    diagnosis: string;
    symptoms: string[];
    treatment: string;
    followUp?: string;
  }[];
  prescriptions: {
    id: string;
    date: string;
    medications: string[];
    status: 'active' | 'completed' | 'stopped';
  }[];
  labResults: {
    id: string;
    date: string;
    testType: string;
    status: 'normal' | 'abnormal' | 'critical';
    summary: string;
  }[];
}

interface PatientHistoryProps {
  searchQuery?: string;
}

const PatientHistory: React.FC<PatientHistoryProps> = ({ searchQuery = '' }) => {
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);
  const [filterCondition, setFilterCondition] = useState('all');
  const [sortBy, setSortBy] = useState('lastVisit');

  // Mock patient data
  const patients: PatientRecord[] = [
    {
      id: '1',
      patientName: 'Sarah Johnson',
      patientAge: 34,
      patientGender: 'Female',
      patientId: 'P001234',
      lastVisit: '2024-12-20',
      totalVisits: 8,
      chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
      allergies: ['Penicillin', 'Shellfish'],
      emergencyContact: {
        name: 'John Johnson',
        phone: '+1-555-0123',
        relationship: 'Spouse'
      },
      visits: [
        {
          id: 'v1',
          date: '2024-12-20',
          diagnosis: 'Hypertension follow-up',
          symptoms: ['Headache', 'Dizziness'],
          treatment: 'Adjusted medication dosage',
          followUp: '2025-01-20'
        },
        {
          id: 'v2',
          date: '2024-11-15',
          diagnosis: 'Diabetes management',
          symptoms: ['Fatigue', 'Increased thirst'],
          treatment: 'Dietary counseling, medication review'
        }
      ],
      prescriptions: [
        {
          id: 'pr1',
          date: '2024-12-20',
          medications: ['Lisinopril 10mg', 'Metformin 500mg'],
          status: 'active'
        }
      ],
      labResults: [
        {
          id: 'lr1',
          date: '2024-12-18',
          testType: 'HbA1c',
          status: 'normal',
          summary: 'HbA1c: 6.8% (target <7%)'
        }
      ]
    },
    {
      id: '2',
      patientName: 'Michael Chen',
      patientAge: 45,
      patientGender: 'Male',
      patientId: 'P001235',
      lastVisit: '2024-12-22',
      totalVisits: 12,
      chronicConditions: ['Asthma'],
      allergies: ['Aspirin'],
      emergencyContact: {
        name: 'Lisa Chen',
        phone: '+1-555-0124',
        relationship: 'Wife'
      },
      visits: [
        {
          id: 'v3',
          date: '2024-12-22',
          diagnosis: 'Asthma exacerbation',
          symptoms: ['Shortness of breath', 'Wheezing', 'Chest tightness'],
          treatment: 'Increased inhaler frequency, oral steroids',
          followUp: '2024-12-29'
        }
      ],
      prescriptions: [
        {
          id: 'pr2',
          date: '2024-12-22',
          medications: ['Albuterol inhaler', 'Prednisone 20mg'],
          status: 'active'
        }
      ],
      labResults: [
        {
          id: 'lr2',
          date: '2024-12-21',
          testType: 'Complete Blood Count',
          status: 'normal',
          summary: 'All values within normal range'
        }
      ]
    }
  ];

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.chronicConditions.some(condition => 
                           condition.toLowerCase().includes(searchQuery.toLowerCase())
                         );
    
    const matchesFilter = filterCondition === 'all' || 
                         patient.chronicConditions.some(condition => 
                           condition.toLowerCase().includes(filterCondition.toLowerCase())
                         );
    
    return matchesSearch && matchesFilter;
  });

  const sortedPatients = [...filteredPatients].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.patientName.localeCompare(b.patientName);
      case 'age':
        return b.patientAge - a.patientAge;
      case 'visits':
        return b.totalVisits - a.totalVisits;
      default: // lastVisit
        return new Date(b.lastVisit).getTime() - new Date(a.lastVisit).getTime();
    }
  });

  return (
    <div className="space-y-4">
      {/* Filters and Search */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={filterCondition} onValueChange={setFilterCondition}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Patients</SelectItem>
              <SelectItem value="hypertension">Hypertension</SelectItem>
              <SelectItem value="diabetes">Diabetes</SelectItem>
              <SelectItem value="asthma">Asthma</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lastVisit">Last Visit</SelectItem>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="age">Age</SelectItem>
            <SelectItem value="visits">Total Visits</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Patient List */}
      <div className="grid gap-4">
        {sortedPatients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {patient.patientName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">
                        {patient.patientName}
                      </h4>
                      <Badge variant="outline" className="text-xs">
                        {patient.patientAge}y, {patient.patientGender}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        ID: {patient.patientId}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Last visit: {patient.lastVisit}
                      </div>
                      <div>
                        Total visits: {patient.totalVisits}
                      </div>
                    </div>
                    
                    {patient.chronicConditions.length > 0 && (
                      <div className="mb-2">
                        <span className="text-sm font-medium">Chronic Conditions: </span>
                        <div className="flex gap-1 mt-1">
                          {patient.chronicConditions.map((condition, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {condition}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {patient.allergies.length > 0 && (
                      <div className="mb-2">
                        <span className="text-sm font-medium text-red-600">Allergies: </span>
                        <div className="flex gap-1 mt-1">
                          {patient.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedPatient(patient)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View History
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Patient Medical History</DialogTitle>
                      </DialogHeader>
                      {selectedPatient && (
                        <div className="space-y-4">
                          {/* Patient Info Header */}
                          <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                            <Avatar className="w-16 h-16">
                              <AvatarFallback className="bg-blue-100 text-blue-700 text-lg">
                                {selectedPatient.patientName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="text-xl font-semibold">{selectedPatient.patientName}</h3>
                              <p className="text-muted-foreground">
                                {selectedPatient.patientAge} years old, {selectedPatient.patientGender} • ID: {selectedPatient.patientId}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Emergency Contact: {selectedPatient.emergencyContact.name} ({selectedPatient.emergencyContact.relationship}) - {selectedPatient.emergencyContact.phone}
                              </p>
                            </div>
                          </div>
                          
                          <Tabs defaultValue="visits" className="w-full">
                            <TabsList className="grid w-full grid-cols-4">
                              <TabsTrigger value="visits">Visit History</TabsTrigger>
                              <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                              <TabsTrigger value="lab-results">Lab Results</TabsTrigger>
                              <TabsTrigger value="summary">Summary</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="visits" className="space-y-3">
                              {selectedPatient.visits.map((visit) => (
                                <Card key={visit.id}>
                                  <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <h4 className="font-semibold">{visit.diagnosis}</h4>
                                      <Badge variant="outline">{visit.date}</Badge>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                      <div>
                                        <strong>Symptoms:</strong> {visit.symptoms.join(', ')}
                                      </div>
                                      <div>
                                        <strong>Treatment:</strong> {visit.treatment}
                                      </div>
                                      {visit.followUp && (
                                        <div>
                                          <strong>Follow-up:</strong> {visit.followUp}
                                        </div>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </TabsContent>
                            
                            <TabsContent value="prescriptions" className="space-y-3">
                              {selectedPatient.prescriptions.map((prescription) => (
                                <Card key={prescription.id}>
                                  <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <h4 className="font-semibold">Prescription</h4>
                                      <div className="flex gap-2">
                                        <Badge variant="outline">{prescription.date}</Badge>
                                        <Badge className={
                                          prescription.status === 'active' ? 'bg-green-100 text-green-800' :
                                          prescription.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                                          'bg-red-100 text-red-800'
                                        }>
                                          {prescription.status}
                                        </Badge>
                                      </div>
                                    </div>
                                    <div className="space-y-1">
                                      {prescription.medications.map((med, index) => (
                                        <div key={index} className="text-sm bg-muted/50 p-2 rounded">
                                          <Pill className="w-4 h-4 inline mr-2" />
                                          {med}
                                        </div>
                                      ))}
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                            </TabsContent>
                            
                            <TabsContent value="lab-results" className="space-y-3">
                              {selectedPatient.labResults.map((result) => (
                                <Card key={result.id}>
                                  <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <h4 className="font-semibold">{result.testType}</h4>
                                      <div className="flex gap-2">
                                        <Badge variant="outline">{result.date}</Badge>
                                        <Badge className={
                                          result.status === 'normal' ? 'bg-green-100 text-green-800' :
                                          result.status === 'abnormal' ? 'bg-orange-100 text-orange-800' :
                                          'bg-red-100 text-red-800'
                                        }>
                                          {result.status}
                                        </Badge>
                                      </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">{result.summary}</p>
                                  </CardContent>
                                </Card>
                              ))}
                            </TabsContent>
                            
                            <TabsContent value="summary">
                              <Card>
                                <CardContent className="p-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <h4 className="font-semibold mb-2">Chronic Conditions</h4>
                                      {selectedPatient.chronicConditions.length > 0 ? (
                                        <div className="space-y-1">
                                          {selectedPatient.chronicConditions.map((condition, index) => (
                                            <Badge key={index} variant="secondary">
                                              {condition}
                                            </Badge>
                                          ))}
                                        </div>
                                      ) : (
                                        <p className="text-muted-foreground">None recorded</p>
                                      )}
                                    </div>
                                    <div>
                                      <h4 className="font-semibold mb-2">Allergies</h4>
                                      {selectedPatient.allergies.length > 0 ? (
                                        <div className="space-y-1">
                                          {selectedPatient.allergies.map((allergy, index) => (
                                            <Badge key={index} variant="destructive">
                                              <AlertTriangle className="w-3 h-3 mr-1" />
                                              {allergy}
                                            </Badge>
                                          ))}
                                        </div>
                                      ) : (
                                        <p className="text-muted-foreground">None recorded</p>
                                      )}
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </TabsContent>
                          </Tabs>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                  
                  <Button size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    New Visit
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {sortedPatients.length === 0 && (
        <div className="text-center py-8">
          <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No patients found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default PatientHistory;