import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Pill,
  Clock,
  AlertTriangle,
  CheckCircle,
  Save,
  RefreshCw,
  User,
  Calendar,
  Shield,
  Eye,
  FileText
} from 'lucide-react';
import { useNurseData } from '../hooks/useNurseData';

interface MedicationRecord {
  id: string;
  patientId: string;
  patientName: string;
  medication: string;
  dosage: string;
  route: string;
  frequency: string;
  scheduledTime: string;
  status: 'Due' | 'Given' | 'Overdue' | 'Skipped';
  prescribedBy: string;
  instructions?: string;
}

const MedicationAdministration: React.FC = () => {
  const { dashboardData } = useNurseData();
  const [selectedMedication, setSelectedMedication] = useState<string>('');
  const [administrationData, setAdministrationData] = useState({
    actualDosage: '',
    route: '',
    administrationTime: new Date().toISOString().slice(0, 16),
    patientResponse: '',
    sideEffects: '',
    notes: '',
    witnessNurse: '',
    patientConsent: false,
    allergiesChecked: false,
    identityVerified: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Generate medication records from patient data
  const medicationRecords: MedicationRecord[] = dashboardData.patients.flatMap(patient => 
    patient.medications.map(med => ({
      id: `${patient.id}-${med.name}`,
      patientId: patient.id,
      patientName: patient.name,
      medication: med.name,
      dosage: med.dosage,
      route: 'Oral', // Default route
      frequency: med.frequency,
      scheduledTime: med.nextDue,
      status: med.status,
      prescribedBy: patient.assignedDoctor,
      instructions: med.instructions
    }))
  );

  const dueMedications = medicationRecords.filter(med => 
    med.status === 'Due' || med.status === 'Overdue'
  );

  const selectedMedRecord = medicationRecords.find(med => med.id === selectedMedication);
  const selectedPatient = dashboardData.patients.find(p => p.id === selectedMedRecord?.patientId);

  const validateAdministration = () => {
    const errors: string[] = [];
    
    if (!selectedMedication) errors.push('Please select a medication to administer');
    if (!administrationData.actualDosage) errors.push('Please enter the actual dosage given');
    if (!administrationData.route) errors.push('Please select the route of administration');
    if (!administrationData.patientConsent) errors.push('Patient consent must be obtained');
    if (!administrationData.allergiesChecked) errors.push('Allergies must be checked before administration');
    if (!administrationData.identityVerified) errors.push('Patient identity must be verified');
    
    return errors;
  };

  const handleSubmit = async () => {
    const errors = validateAdministration();
    setValidationErrors(errors);
    
    if (errors.length > 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Medication administered:', {
      medicationId: selectedMedication,
      patientId: selectedMedRecord?.patientId,
      administrationData,
      administeredBy: 'Current Nurse',
      administeredAt: new Date().toISOString()
    });
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setSubmitSuccess(false);
      setSelectedMedication('');
      setAdministrationData({
        actualDosage: '',
        route: '',
        administrationTime: new Date().toISOString().slice(0, 16),
        patientResponse: '',
        sideEffects: '',
        notes: '',
        witnessNurse: '',
        patientConsent: false,
        allergiesChecked: false,
        identityVerified: false
      });
    }, 3000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Overdue': return 'bg-red-100 text-red-800 border-red-200';
      case 'Due': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Given': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Due Medications Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-500" />
            Medications Due ({dueMedications.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {dueMedications.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-muted-foreground">No medications due at this time</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dueMedications.map((med) => (
                <div 
                  key={med.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                    selectedMedication === med.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedMedication(med.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{med.patientName}</h4>
                        <Badge className={getStatusColor(med.status)}>
                          {med.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p><strong>Medication:</strong> {med.medication} - {med.dosage}</p>
                        <p><strong>Frequency:</strong> {med.frequency}</p>
                        <p><strong>Scheduled:</strong> {med.scheduledTime}</p>
                        <p><strong>Prescribed by:</strong> {med.prescribedBy}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Button 
                        variant={selectedMedication === med.id ? "default" : "outline"}
                        size="sm"
                      >
                        {selectedMedication === med.id ? 'Selected' : 'Select'}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Medication Administration Form */}
      {selectedMedRecord && selectedPatient && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-green-500" />
              Administer Medication
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Patient and Medication Info */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Patient Information
                  </h4>
                  <div className="text-sm space-y-1 mt-2">
                    <p><strong>Name:</strong> {selectedPatient.name}</p>
                    <p><strong>Age:</strong> {selectedPatient.age} years</p>
                    <p><strong>Room:</strong> {selectedPatient.roomNumber}</p>
                    <p><strong>Condition:</strong> {selectedPatient.condition}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold flex items-center gap-2">
                    <Pill className="w-4 h-4" />
                    Medication Details
                  </h4>
                  <div className="text-sm space-y-1 mt-2">
                    <p><strong>Medication:</strong> {selectedMedRecord.medication}</p>
                    <p><strong>Prescribed Dose:</strong> {selectedMedRecord.dosage}</p>
                    <p><strong>Frequency:</strong> {selectedMedRecord.frequency}</p>
                    <p><strong>Prescribed by:</strong> {selectedMedRecord.prescribedBy}</p>
                  </div>
                </div>
              </div>
              
              {selectedMedRecord.instructions && (
                <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-500">
                  <p className="text-sm"><strong>Special Instructions:</strong> {selectedMedRecord.instructions}</p>
                </div>
              )}
            </div>

            {/* Safety Checks */}
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Safety Verification (Required)
              </h4>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="identity"
                    checked={administrationData.identityVerified}
                    onCheckedChange={(checked) => 
                      setAdministrationData(prev => ({ ...prev, identityVerified: !!checked }))
                    }
                  />
                  <Label htmlFor="identity" className="text-sm">
                    Patient identity verified (checked ID band and asked patient to state name)
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="allergies"
                    checked={administrationData.allergiesChecked}
                    onCheckedChange={(checked) => 
                      setAdministrationData(prev => ({ ...prev, allergiesChecked: !!checked }))
                    }
                  />
                  <Label htmlFor="allergies" className="text-sm">
                    Allergies checked and no contraindications found
                  </Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="consent"
                    checked={administrationData.patientConsent}
                    onCheckedChange={(checked) => 
                      setAdministrationData(prev => ({ ...prev, patientConsent: !!checked }))
                    }
                  />
                  <Label htmlFor="consent" className="text-sm">
                    Patient consent obtained and medication explained
                  </Label>
                </div>
              </div>
            </div>

            {/* Administration Details */}
            <div className="space-y-4">
              <h4 className="font-semibold">Administration Details</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="actualDosage">Actual Dosage Given</Label>
                  <Input
                    id="actualDosage"
                    placeholder={selectedMedRecord.dosage}
                    value={administrationData.actualDosage}
                    onChange={(e) => setAdministrationData(prev => ({ ...prev, actualDosage: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="route">Route of Administration</Label>
                  <Select 
                    value={administrationData.route} 
                    onValueChange={(value) => setAdministrationData(prev => ({ ...prev, route: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select route" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oral">Oral (PO)</SelectItem>
                      <SelectItem value="iv">Intravenous (IV)</SelectItem>
                      <SelectItem value="im">Intramuscular (IM)</SelectItem>
                      <SelectItem value="sc">Subcutaneous (SC)</SelectItem>
                      <SelectItem value="topical">Topical</SelectItem>
                      <SelectItem value="inhaled">Inhaled</SelectItem>
                      <SelectItem value="rectal">Rectal (PR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="administrationTime">Administration Time</Label>
                <Input
                  id="administrationTime"
                  type="datetime-local"
                  value={administrationData.administrationTime}
                  onChange={(e) => setAdministrationData(prev => ({ ...prev, administrationTime: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="witnessNurse">Witness Nurse (if required)</Label>
                <Input
                  id="witnessNurse"
                  placeholder="Name of witnessing nurse"
                  value={administrationData.witnessNurse}
                  onChange={(e) => setAdministrationData(prev => ({ ...prev, witnessNurse: e.target.value }))}
                />
              </div>
            </div>

            {/* Patient Response */}
            <div className="space-y-4">
              <h4 className="font-semibold">Patient Response & Monitoring</h4>
              
              <div className="space-y-2">
                <Label htmlFor="patientResponse">Patient Response</Label>
                <Select 
                  value={administrationData.patientResponse} 
                  onValueChange={(value) => setAdministrationData(prev => ({ ...prev, patientResponse: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient response" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tolerated-well">Tolerated well</SelectItem>
                    <SelectItem value="mild-discomfort">Mild discomfort</SelectItem>
                    <SelectItem value="nausea">Nausea</SelectItem>
                    <SelectItem value="refused">Patient refused</SelectItem>
                    <SelectItem value="other">Other (see notes)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="sideEffects">Side Effects Observed</Label>
                <Textarea
                  id="sideEffects"
                  placeholder="Document any side effects or adverse reactions..."
                  value={administrationData.sideEffects}
                  onChange={(e) => setAdministrationData(prev => ({ ...prev, sideEffects: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional observations or notes..."
                  value={administrationData.notes}
                  onChange={(e) => setAdministrationData(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>
            </div>

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <ul className="list-disc list-inside space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            {/* Success Message */}
            {submitSuccess && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Medication administration recorded successfully! The patient's medication record has been updated.
                </AlertDescription>
              </Alert>
            )}

            {/* Submit Buttons */}
            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Recording Administration...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Record Administration
                  </>
                )}
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => {
                  setAdministrationData({
                    actualDosage: '',
                    route: '',
                    administrationTime: new Date().toISOString().slice(0, 16),
                    patientResponse: '',
                    sideEffects: '',
                    notes: '',
                    witnessNurse: '',
                    patientConsent: false,
                    allergiesChecked: false,
                    identityVerified: false
                  });
                  setValidationErrors([]);
                }}
              >
                Clear Form
              </Button>
            </div>

            {/* Timestamp */}
            <div className="text-xs text-muted-foreground flex items-center gap-1 pt-2 border-t">
              <Calendar className="w-3 h-3" />
              Administration recorded: {new Date().toLocaleString()}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MedicationAdministration;