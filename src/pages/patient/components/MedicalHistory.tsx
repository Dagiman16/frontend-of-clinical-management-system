import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  FileText,
  Calendar,
  User,
  Download,
  Search,
  Filter,
  Eye,
  Heart,
  Activity,
  Pill,
  Stethoscope
} from 'lucide-react';

interface MedicalRecord {
  id: string;
  date: string;
  type: 'visit' | 'diagnosis' | 'treatment' | 'surgery' | 'test';
  title: string;
  doctor: string;
  department: string;
  description: string;
  diagnosis?: string;
  treatment?: string;
  medications?: string[];
  notes?: string;
  attachments?: string[];
}

interface MedicalHistoryProps {
  history?: MedicalRecord[];
}

function MedicalHistory({ history: propHistory }: MedicalHistoryProps) {
  const [history] = useState<MedicalRecord[]>(propHistory || [
    {
      id: '1',
      date: '2024-12-20',
      type: 'visit',
      title: 'Cardiology Follow-up',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      description: 'Regular follow-up for hypertension management',
      diagnosis: 'Essential Hypertension (I10)',
      treatment: 'Continue current medication regimen',
      medications: ['Lisinopril 10mg', 'Hydrochlorothiazide 25mg'],
      notes: 'Blood pressure well controlled. Patient reports no side effects.',
      attachments: ['BP_Chart_Dec2024.pdf', 'ECG_Results.pdf']
    },
    {
      id: '2',
      date: '2024-12-18',
      type: 'test',
      title: 'Comprehensive Metabolic Panel',
      doctor: 'Dr. Michael Chen',
      department: 'Laboratory',
      description: 'Routine blood work for metabolic assessment',
      notes: 'All values within normal limits. Cholesterol levels improved.',
      attachments: ['Lab_Results_Dec18.pdf']
    },
    {
      id: '3',
      date: '2024-11-15',
      type: 'visit',
      title: 'Annual Physical Examination',
      doctor: 'Dr. Emily Davis',
      department: 'General Medicine',
      description: 'Comprehensive annual health assessment',
      diagnosis: 'General health maintenance',
      treatment: 'Continue preventive care measures',
      medications: ['Multivitamin', 'Vitamin D3 1000IU'],
      notes: 'Overall health excellent. Recommended lifestyle modifications discussed.',
      attachments: ['Physical_Exam_Nov2024.pdf']
    },
    {
      id: '4',
      date: '2024-10-08',
      type: 'diagnosis',
      title: 'Hypertension Diagnosis',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      description: 'Initial diagnosis and treatment plan for elevated blood pressure',
      diagnosis: 'Essential Hypertension (I10)',
      treatment: 'Lifestyle modifications and antihypertensive medication',
      medications: ['Lisinopril 5mg (started)'],
      notes: 'Patient counseled on diet, exercise, and medication compliance.',
      attachments: ['HTN_Treatment_Plan.pdf', 'Patient_Education_Materials.pdf']
    },
    {
      id: '5',
      date: '2024-09-22',
      type: 'test',
      title: 'Cardiac Stress Test',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      description: 'Exercise stress test to evaluate cardiac function',
      notes: 'Normal cardiac response to exercise. No evidence of ischemia.',
      attachments: ['Stress_Test_Results.pdf', 'ECG_Strips.pdf']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'visit':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'diagnosis':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'treatment':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'surgery':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'test':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'visit':
        return <Stethoscope className="w-4 h-4" />;
      case 'diagnosis':
        return <Heart className="w-4 h-4" />;
      case 'treatment':
        return <Pill className="w-4 h-4" />;
      case 'surgery':
        return <Activity className="w-4 h-4" />;
      case 'test':
        return <FileText className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const filteredHistory = history.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === 'all' || record.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search medical history..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedType === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedType('all')}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={selectedType === 'visit' ? 'default' : 'outline'}
            onClick={() => setSelectedType('visit')}
            size="sm"
          >
            Visits
          </Button>
          <Button
            variant={selectedType === 'test' ? 'default' : 'outline'}
            onClick={() => setSelectedType('test')}
            size="sm"
          >
            Tests
          </Button>
          <Button
            variant={selectedType === 'diagnosis' ? 'default' : 'outline'}
            onClick={() => setSelectedType('diagnosis')}
            size="sm"
          >
            Diagnoses
          </Button>
        </div>
      </div>

      {/* Medical History Timeline */}
      <div className="space-y-4">
        {filteredHistory.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No records found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedType !== 'all' 
                  ? "No medical records match your search criteria."
                  : "Your medical history will appear here as you receive care."
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredHistory.map((record, index) => (
            <Card key={record.id} className="relative">
              {/* Timeline connector */}
              {index < filteredHistory.length - 1 && (
                <div className="absolute left-8 top-16 w-0.5 h-8 bg-border" />
              )}
              
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg flex-shrink-0">
                    {getTypeIcon(record.type)}
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{record.title}</h3>
                          <Badge className={getTypeColor(record.type)}>
                            {record.type.charAt(0).toUpperCase() + record.type.slice(1)}
                          </Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{record.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{record.doctor} • {record.department}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedRecord(record)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                {getTypeIcon(record.type)}
                                {record.title}
                              </DialogTitle>
                              <DialogDescription>
                                {record.date} • {record.doctor} • {record.department}
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="space-y-4 py-4">
                              <div>
                                <h4 className="font-semibold mb-2">Description</h4>
                                <p className="text-sm text-muted-foreground">{record.description}</p>
                              </div>
                              
                              {record.diagnosis && (
                                <div>
                                  <h4 className="font-semibold mb-2">Diagnosis</h4>
                                  <p className="text-sm text-muted-foreground">{record.diagnosis}</p>
                                </div>
                              )}
                              
                              {record.treatment && (
                                <div>
                                  <h4 className="font-semibold mb-2">Treatment</h4>
                                  <p className="text-sm text-muted-foreground">{record.treatment}</p>
                                </div>
                              )}
                              
                              {record.medications && record.medications.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-2">Medications</h4>
                                  <ul className="text-sm text-muted-foreground space-y-1">
                                    {record.medications.map((med, idx) => (
                                      <li key={idx} className="flex items-center gap-2">
                                        <Pill className="w-3 h-3" />
                                        {med}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              
                              {record.notes && (
                                <div>
                                  <h4 className="font-semibold mb-2">Notes</h4>
                                  <p className="text-sm text-muted-foreground">{record.notes}</p>
                                </div>
                              )}
                              
                              {record.attachments && record.attachments.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-2">Attachments</h4>
                                  <div className="space-y-2">
                                    {record.attachments.map((attachment, idx) => (
                                      <div key={idx} className="flex items-center justify-between p-2 border rounded">
                                        <span className="text-sm">{attachment}</span>
                                        <Button variant="outline" size="sm">
                                          <Download className="w-4 h-4" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        {record.attachments && record.attachments.length > 0 && (
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">{record.description}</p>
                    
                    {record.diagnosis && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm font-medium text-red-800">Diagnosis: {record.diagnosis}</p>
                      </div>
                    )}
                    
                    {record.medications && record.medications.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {record.medications.map((med, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <Pill className="w-3 h-3 mr-1" />
                            {med}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Summary Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <FileText className="w-5 h-5" />
            Medical History Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{history.filter(r => r.type === 'visit').length}</p>
              <p className="text-sm text-blue-700">Total Visits</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{history.filter(r => r.type === 'test').length}</p>
              <p className="text-sm text-blue-700">Tests Completed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{history.filter(r => r.type === 'diagnosis').length}</p>
              <p className="text-sm text-blue-700">Diagnoses</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{history.length}</p>
              <p className="text-sm text-blue-700">Total Records</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default MedicalHistory;