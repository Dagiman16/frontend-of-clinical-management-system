import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Pill,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  Edit,
  Printer,
  Send,
  Plus,
  X,
  Search
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

interface Medication {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

interface Prescription {
  id: string;
  patientName: string;
  patientAge: number;
  prescriptionDate: string;
  status: 'active' | 'completed' | 'stopped' | 'expired';
  medications: Medication[];
  diagnosis: string;
  doctorNotes?: string;
  pharmacyStatus: 'pending' | 'dispensed' | 'partially-dispensed';
}

interface PrescriptionHistoryProps {
  prescriptions: Prescription[];
  detailed?: boolean;
}

const PrescriptionHistory: React.FC<PrescriptionHistoryProps> = ({ 
  prescriptions, 
  detailed = false 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [newPrescription, setNewPrescription] = useState({
    patientName: '',
    diagnosis: '',
    medications: [{ drugName: '', dosage: '', frequency: '', duration: '', instructions: '' }],
    notes: ''
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'stopped': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'expired': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getPharmacyStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'dispensed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'partially-dispensed': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'stopped': return <X className="w-4 h-4" />;
      case 'expired': return <Clock className="w-4 h-4" />;
      default: return <Pill className="w-4 h-4" />;
    }
  };

  const addMedication = () => {
    setNewPrescription(prev => ({
      ...prev,
      medications: [...prev.medications, { drugName: '', dosage: '', frequency: '', duration: '', instructions: '' }]
    }));
  };

  const removeMedication = (index: number) => {
    setNewPrescription(prev => ({
      ...prev,
      medications: prev.medications.filter((_, i) => i !== index)
    }));
  };

  const filteredPrescriptions = prescriptions.filter(prescription =>
    prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.medications.some(med => 
      med.drugName.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (prescriptions.length === 0) {
    return (
      <div className="text-center py-8">
        <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No prescriptions found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and New Prescription */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search prescriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Prescription</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input
                    id="patientName"
                    value={newPrescription.patientName}
                    onChange={(e) => setNewPrescription(prev => ({ ...prev, patientName: e.target.value }))}
                    placeholder="Enter patient name"
                  />
                </div>
                <div>
                  <Label htmlFor="diagnosis">Diagnosis</Label>
                  <Input
                    id="diagnosis"
                    value={newPrescription.diagnosis}
                    onChange={(e) => setNewPrescription(prev => ({ ...prev, diagnosis: e.target.value }))}
                    placeholder="Enter diagnosis"
                  />
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Medications</Label>
                  <Button type="button" variant="outline" size="sm" onClick={addMedication}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add Medication
                  </Button>
                </div>
                
                {newPrescription.medications.map((medication, index) => (
                  <Card key={index} className="p-4 mb-3">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium">Medication {index + 1}</h4>
                      {newPrescription.medications.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMedication(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Drug Name</Label>
                        <Input
                          value={medication.drugName}
                          onChange={(e) => {
                            const newMeds = [...newPrescription.medications];
                            newMeds[index].drugName = e.target.value;
                            setNewPrescription(prev => ({ ...prev, medications: newMeds }));
                          }}
                          placeholder="e.g., Amoxicillin"
                        />
                      </div>
                      <div>
                        <Label>Dosage</Label>
                        <Input
                          value={medication.dosage}
                          onChange={(e) => {
                            const newMeds = [...newPrescription.medications];
                            newMeds[index].dosage = e.target.value;
                            setNewPrescription(prev => ({ ...prev, medications: newMeds }));
                          }}
                          placeholder="e.g., 500mg"
                        />
                      </div>
                      <div>
                        <Label>Frequency</Label>
                        <Select
                          value={medication.frequency}
                          onValueChange={(value) => {
                            const newMeds = [...newPrescription.medications];
                            newMeds[index].frequency = value;
                            setNewPrescription(prev => ({ ...prev, medications: newMeds }));
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Once daily">Once daily</SelectItem>
                            <SelectItem value="Twice daily">Twice daily</SelectItem>
                            <SelectItem value="Three times daily">Three times daily</SelectItem>
                            <SelectItem value="Four times daily">Four times daily</SelectItem>
                            <SelectItem value="As needed">As needed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Duration</Label>
                        <Input
                          value={medication.duration}
                          onChange={(e) => {
                            const newMeds = [...newPrescription.medications];
                            newMeds[index].duration = e.target.value;
                            setNewPrescription(prev => ({ ...prev, medications: newMeds }));
                          }}
                          placeholder="e.g., 7 days"
                        />
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <Label>Special Instructions</Label>
                      <Input
                        value={medication.instructions}
                        onChange={(e) => {
                          const newMeds = [...newPrescription.medications];
                          newMeds[index].instructions = e.target.value;
                          setNewPrescription(prev => ({ ...prev, medications: newMeds }));
                        }}
                        placeholder="e.g., Take with food"
                      />
                    </div>
                  </Card>
                ))}
              </div>
              
              <div>
                <Label htmlFor="notes">Doctor's Notes</Label>
                <Textarea
                  id="notes"
                  value={newPrescription.notes}
                  onChange={(e) => setNewPrescription(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Additional notes or instructions"
                  className="min-h-[80px]"
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline">Save as Draft</Button>
                <Button>Create Prescription</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Prescriptions List */}
      {filteredPrescriptions.map((prescription) => (
        <Card key={prescription.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-green-100 text-green-700">
                    {prescription.patientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground">
                      {prescription.patientName}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      {prescription.patientAge}y
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getStatusColor(prescription.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(prescription.status)}
                        {prescription.status}
                      </div>
                    </Badge>
                    <Badge className={getPharmacyStatusColor(prescription.pharmacyStatus)}>
                      {prescription.pharmacyStatus.replace('-', ' ')}
                    </Badge>
                  </div>
                  
                  <p className="text-sm font-medium text-foreground mb-2">
                    <strong>Diagnosis:</strong> {prescription.diagnosis}
                  </p>
                  
                  <div className="text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1 mb-1">
                      <Calendar className="w-4 h-4" />
                      {prescription.prescriptionDate}
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <h5 className="text-sm font-medium">Medications:</h5>
                    {prescription.medications.slice(0, detailed ? prescription.medications.length : 2).map((med, index) => (
                      <div key={index} className="text-sm bg-muted/50 p-2 rounded">
                        <div className="font-medium">{med.drugName} - {med.dosage}</div>
                        <div className="text-muted-foreground">
                          {med.frequency} for {med.duration}
                          {med.instructions && ` • ${med.instructions}`}
                        </div>
                      </div>
                    ))}
                    {!detailed && prescription.medications.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{prescription.medications.length - 2} more medications
                      </p>
                    )}
                  </div>
                  
                  {detailed && prescription.doctorNotes && (
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-950 rounded">
                      <p className="text-sm">
                        <strong>Notes:</strong> {prescription.doctorNotes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <Printer className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                
                {prescription.status === 'active' && (
                  <Button size="sm" variant="destructive" className="h-8">
                    Stop
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PrescriptionHistory;