import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Clock,
  MapPin,
  User,
  AlertTriangle,
  CheckCircle,
  Activity,
  Eye,
  Thermometer,
  Heart,
  Pill,
  Stethoscope
} from 'lucide-react';
import { Patient } from '../types';

interface PatientsListProps {
  patients: Patient[];
  showCondition?: boolean;
  detailed?: boolean;
}

const PatientsList: React.FC<PatientsListProps> = ({ 
  patients, 
  showCondition = false,
  detailed = false 
}) => {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'Stable': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Improving': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'Deteriorating': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'Critical': return <AlertTriangle className="w-4 h-4" />;
      case 'Stable': return <CheckCircle className="w-4 h-4" />;
      case 'Improving': return <Activity className="w-4 h-4" />;
      case 'Deteriorating': return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleRecordVitals = (patient: Patient) => {
    console.log(`Recording vitals for ${patient.name}`);
    // This would open a vitals recording dialog
  };

  const handleGiveMedication = (patient: Patient) => {
    console.log(`Giving medication to ${patient.name}`);
    // This would open a medication administration dialog
  };

  if (patients.length === 0) {
    return (
      <div className="text-center py-8">
        <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No patients assigned</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {patients.map((patient) => (
          <Card 
            key={patient.id} 
            className={`hover:shadow-md transition-shadow cursor-pointer ${
              patient.condition === 'Critical' ? 'border-red-200 bg-red-50/50 dark:bg-red-950/20' :
              patient.condition === 'Deteriorating' ? 'border-orange-200 bg-orange-50/50 dark:bg-orange-950/20' :
              'hover:bg-accent/50'
            }`}
            onClick={() => handleViewPatient(patient)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={`${
                      patient.condition === 'Critical' ? 'bg-red-100 text-red-700' :
                      patient.condition === 'Stable' ? 'bg-green-100 text-green-700' :
                      patient.condition === 'Improving' ? 'bg-blue-100 text-blue-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground truncate">
                        {patient.name}
                      </h4>
                      <Badge variant="outline" className="text-xs">
                        {patient.age}y, {patient.gender}
                      </Badge>
                      {showCondition && (
                        <Badge className={getConditionColor(patient.condition)}>
                          <div className="flex items-center gap-1">
                            {getConditionIcon(patient.condition)}
                            {patient.condition}
                          </div>
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {patient.roomNumber} - {patient.bedNumber}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Vitals: {patient.lastVitalsTime}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      <strong>Diagnosis:</strong> {patient.diagnosis}
                    </p>
                    
                    {detailed && (
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-4">
                          <span className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs">
                            Temp: {patient.vitals.temperature}
                          </span>
                          <span className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded text-xs">
                            BP: {patient.vitals.bloodPressure}
                          </span>
                          <span className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-xs">
                            HR: {patient.vitals.heartRate}
                          </span>
                        </div>
                        
                        {patient.medications.filter(m => m.status === 'Due' || m.status === 'Overdue').length > 0 && (
                          <div className="flex items-center gap-1 text-orange-600">
                            <Pill className="w-4 h-4" />
                            <span className="text-xs">
                              {patient.medications.filter(m => m.status === 'Due' || m.status === 'Overdue').length} medication(s) due
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col gap-1" onClick={(e) => e.stopPropagation()}>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 px-2"
                    onClick={() => handleViewPatient(patient)}
                    title="View Patient Details"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-8 px-2"
                    onClick={() => handleRecordVitals(patient)}
                    title="Record Vitals"
                  >
                    <Thermometer className="w-4 h-4" />
                  </Button>
                  
                  {patient.medications.some(m => m.status === 'Due' || m.status === 'Overdue') && (
                    <Button 
                      size="sm" 
                      className={`h-8 px-2 ${
                        patient.medications.some(m => m.status === 'Overdue') 
                          ? 'bg-red-600 hover:bg-red-700' 
                          : 'bg-orange-600 hover:bg-orange-700'
                      }`}
                      onClick={() => handleGiveMedication(patient)}
                      title="Give Medication"
                    >
                      <Pill className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Patient Details Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Patient Details</DialogTitle>
            <DialogDescription>
              Comprehensive patient information and care status
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-6 py-4">
              {/* Patient Info */}
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className={`${getConditionColor(selectedPatient.condition)} text-lg font-bold`}>
                    {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedPatient.name}</h3>
                  <p className="text-muted-foreground">
                    {selectedPatient.age} years old, {selectedPatient.gender}
                  </p>
                  <div className="flex gap-2 mt-1">
                    <Badge className={getConditionColor(selectedPatient.condition)}>
                      {selectedPatient.condition}
                    </Badge>
                    <Badge variant="outline">{selectedPatient.ward}</Badge>
                  </div>
                </div>
              </div>
              
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Room:</strong>
                  <p>{selectedPatient.roomNumber} - {selectedPatient.bedNumber}</p>
                </div>
                <div>
                  <strong>Admission Date:</strong>
                  <p>{selectedPatient.admissionDate}</p>
                </div>
                <div>
                  <strong>Assigned Doctor:</strong>
                  <p>{selectedPatient.assignedDoctor}</p>
                </div>
                <div>
                  <strong>Last Vitals:</strong>
                  <p>{selectedPatient.lastVitalsTime}</p>
                </div>
                <div className="col-span-2">
                  <strong>Diagnosis:</strong>
                  <p>{selectedPatient.diagnosis}</p>
                </div>
              </div>

              {/* Vital Signs */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Current Vital Signs
                </h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded">
                    <div className="text-sm font-medium">Temperature</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.temperature}</div>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950 p-3 rounded">
                    <div className="text-sm font-medium">Blood Pressure</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.bloodPressure}</div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-950 p-3 rounded">
                    <div className="text-sm font-medium">Heart Rate</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.heartRate}</div>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-950 p-3 rounded">
                    <div className="text-sm font-medium">O2 Saturation</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.oxygenSaturation}</div>
                  </div>
                  <div className="bg-orange-50 dark:bg-orange-950 p-3 rounded">
                    <div className="text-sm font-medium">Respiratory Rate</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.respiratoryRate}</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-950 p-3 rounded">
                    <div className="text-sm font-medium">Pain Level</div>
                    <div className="text-lg font-bold">{selectedPatient.vitals.painLevel}/10</div>
                  </div>
                </div>
              </div>

              {/* Medications */}
              <div>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Pill className="w-4 h-4" />
                  Current Medications
                </h4>
                <div className="space-y-2">
                  {selectedPatient.medications.map((med, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div>
                        <div className="font-medium">{med.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {med.dosage} - {med.frequency}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={
                          med.status === 'Overdue' ? 'bg-red-100 text-red-800' :
                          med.status === 'Due' ? 'bg-orange-100 text-orange-800' :
                          'bg-green-100 text-green-800'
                        }>
                          {med.status}
                        </Badge>
                        <div className="text-sm text-muted-foreground mt-1">
                          Next: {med.nextDue}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Alerts */}
              {selectedPatient.alerts.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Active Alerts
                  </h4>
                  <div className="space-y-2">
                    {selectedPatient.alerts.map((alert, index) => (
                      <div key={index} className={`p-3 rounded border-l-4 ${
                        alert.priority === 'High' ? 'border-red-500 bg-red-50 dark:bg-red-950' :
                        alert.priority === 'Medium' ? 'border-orange-500 bg-orange-50 dark:bg-orange-950' :
                        'border-blue-500 bg-blue-50 dark:bg-blue-950'
                      }`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{alert.type}</div>
                            <div className="text-sm text-muted-foreground">{alert.message}</div>
                          </div>
                          <div className="text-xs text-muted-foreground">{alert.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-2">Quick Actions</h4>
                <div className="flex gap-2 flex-wrap">
                  <Button size="sm" onClick={() => handleRecordVitals(selectedPatient)}>
                    <Thermometer className="w-4 h-4 mr-2" />
                    Record Vitals
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleGiveMedication(selectedPatient)}>
                    <Pill className="w-4 h-4 mr-2" />
                    Give Medication
                  </Button>
                  <Button size="sm" variant="outline">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Update Condition
                  </Button>
                  <Button size="sm" variant="outline">
                    <Activity className="w-4 h-4 mr-2" />
                    View History
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PatientsList;