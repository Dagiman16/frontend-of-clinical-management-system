import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Thermometer,
  Heart,
  Activity,
  Gauge,
  Wind,
  AlertTriangle,
  CheckCircle,
  Save,
  RefreshCw,
  Clock
} from 'lucide-react';
import { useNurseData } from '../hooks/useNurseData';

const VitalsRecording: React.FC = () => {
  const { dashboardData } = useNurseData();
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [vitalsData, setVitalsData] = useState({
    temperature: '',
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    heartRate: '',
    oxygenSaturation: '',
    respiratoryRate: '',
    painLevel: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validateVitals = () => {
    const errors: string[] = [];
    
    if (!selectedPatient) errors.push('Please select a patient');
    
    // Temperature validation (Normal: 97-99°F)
    const temp = parseFloat(vitalsData.temperature);
    if (vitalsData.temperature && (temp < 95 || temp > 110)) {
      errors.push('Temperature seems unusual (95-110°F expected)');
    }
    
    // Blood pressure validation
    const systolic = parseInt(vitalsData.bloodPressureSystolic);
    const diastolic = parseInt(vitalsData.bloodPressureDiastolic);
    if (vitalsData.bloodPressureSystolic && (systolic < 60 || systolic > 250)) {
      errors.push('Systolic BP seems unusual (60-250 mmHg expected)');
    }
    if (vitalsData.bloodPressureDiastolic && (diastolic < 40 || diastolic > 150)) {
      errors.push('Diastolic BP seems unusual (40-150 mmHg expected)');
    }
    
    // Heart rate validation (Normal: 60-100 bpm)
    const hr = parseInt(vitalsData.heartRate);
    if (vitalsData.heartRate && (hr < 30 || hr > 200)) {
      errors.push('Heart rate seems unusual (30-200 bpm expected)');
    }
    
    // Oxygen saturation validation (Normal: 95-100%)
    const o2 = parseInt(vitalsData.oxygenSaturation);
    if (vitalsData.oxygenSaturation && (o2 < 70 || o2 > 100)) {
      errors.push('Oxygen saturation seems unusual (70-100% expected)');
    }
    
    return errors;
  };

  const getVitalStatus = (vital: string, value: string) => {
    const numValue = parseFloat(value);
    if (!value || isNaN(numValue)) return 'normal';
    
    switch (vital) {
      case 'temperature':
        if (numValue < 97 || numValue > 99) return 'abnormal';
        if (numValue < 95 || numValue > 104) return 'critical';
        break;
      case 'heartRate':
        if (numValue < 60 || numValue > 100) return 'abnormal';
        if (numValue < 40 || numValue > 150) return 'critical';
        break;
      case 'oxygenSaturation':
        if (numValue < 95) return 'abnormal';
        if (numValue < 90) return 'critical';
        break;
      case 'systolic':
        if (numValue < 90 || numValue > 140) return 'abnormal';
        if (numValue < 70 || numValue > 180) return 'critical';
        break;
      case 'diastolic':
        if (numValue < 60 || numValue > 90) return 'abnormal';
        if (numValue < 40 || numValue > 120) return 'critical';
        break;
    }
    return 'normal';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'abnormal': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const handleSubmit = async () => {
    const errors = validateVitals();
    setValidationErrors(errors);
    
    if (errors.length > 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Vitals recorded:', {
      patientId: selectedPatient,
      vitals: vitalsData,
      recordedAt: new Date().toISOString(),
      recordedBy: 'Current Nurse'
    });
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setSubmitSuccess(false);
      setVitalsData({
        temperature: '',
        bloodPressureSystolic: '',
        bloodPressureDiastolic: '',
        heartRate: '',
        oxygenSaturation: '',
        respiratoryRate: '',
        painLevel: '',
        notes: ''
      });
      setSelectedPatient('');
    }, 3000);
  };

  const selectedPatientData = dashboardData.patients.find(p => p.id === selectedPatient);

  return (
    <div className="space-y-6">
      {/* Patient Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            Select Patient
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="patient">Patient</Label>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a patient to record vitals" />
                </SelectTrigger>
                <SelectContent>
                  {dashboardData.patients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.id}>
                      {patient.name} - {patient.roomNumber} ({patient.condition})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {selectedPatientData && (
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{selectedPatientData.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedPatientData.age}y, {selectedPatientData.gender} • {selectedPatientData.roomNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Diagnosis: {selectedPatientData.diagnosis}
                    </p>
                  </div>
                  <Badge className={
                    selectedPatientData.condition === 'Critical' ? 'bg-red-100 text-red-800' :
                    selectedPatientData.condition === 'Stable' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }>
                    {selectedPatientData.condition}
                  </Badge>
                </div>
                
                <div className="mt-3 text-sm">
                  <strong>Last Vitals:</strong> {selectedPatientData.lastVitalsTime}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Vitals Recording Form */}
      {selectedPatient && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-red-500" />
              Record Vital Signs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Temperature */}
            <div className="space-y-2">
              <Label htmlFor="temperature" className="flex items-center gap-2">
                <Thermometer className="w-4 h-4" />
                Temperature (°F)
              </Label>
              <div className="flex gap-2">
                <Input
                  id="temperature"
                  type="number"
                  step="0.1"
                  placeholder="98.6"
                  value={vitalsData.temperature}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, temperature: e.target.value }))}
                  className={getStatusColor(getVitalStatus('temperature', vitalsData.temperature))}
                />
                <Badge variant="outline" className="px-3 py-2">
                  Normal: 97-99°F
                </Badge>
              </div>
            </div>

            {/* Blood Pressure */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Blood Pressure (mmHg)
              </Label>
              <div className="flex gap-2 items-center">
                <Input
                  type="number"
                  placeholder="120"
                  value={vitalsData.bloodPressureSystolic}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, bloodPressureSystolic: e.target.value }))}
                  className={`flex-1 ${getStatusColor(getVitalStatus('systolic', vitalsData.bloodPressureSystolic))}`}
                />
                <span className="text-lg font-bold">/</span>
                <Input
                  type="number"
                  placeholder="80"
                  value={vitalsData.bloodPressureDiastolic}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, bloodPressureDiastolic: e.target.value }))}
                  className={`flex-1 ${getStatusColor(getVitalStatus('diastolic', vitalsData.bloodPressureDiastolic))}`}
                />
                <Badge variant="outline" className="px-3 py-2">
                  Normal: 90-140/60-90
                </Badge>
              </div>
            </div>

            {/* Heart Rate */}
            <div className="space-y-2">
              <Label htmlFor="heartRate" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Heart Rate (bpm)
              </Label>
              <div className="flex gap-2">
                <Input
                  id="heartRate"
                  type="number"
                  placeholder="72"
                  value={vitalsData.heartRate}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, heartRate: e.target.value }))}
                  className={getStatusColor(getVitalStatus('heartRate', vitalsData.heartRate))}
                />
                <Badge variant="outline" className="px-3 py-2">
                  Normal: 60-100 bpm
                </Badge>
              </div>
            </div>

            {/* Oxygen Saturation */}
            <div className="space-y-2">
              <Label htmlFor="oxygenSaturation" className="flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Oxygen Saturation (%)
              </Label>
              <div className="flex gap-2">
                <Input
                  id="oxygenSaturation"
                  type="number"
                  placeholder="98"
                  value={vitalsData.oxygenSaturation}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, oxygenSaturation: e.target.value }))}
                  className={getStatusColor(getVitalStatus('oxygenSaturation', vitalsData.oxygenSaturation))}
                />
                <Badge variant="outline" className="px-3 py-2">
                  Normal: 95-100%
                </Badge>
              </div>
            </div>

            {/* Respiratory Rate */}
            <div className="space-y-2">
              <Label htmlFor="respiratoryRate" className="flex items-center gap-2">
                <Wind className="w-4 h-4" />
                Respiratory Rate (/min)
              </Label>
              <div className="flex gap-2">
                <Input
                  id="respiratoryRate"
                  type="number"
                  placeholder="16"
                  value={vitalsData.respiratoryRate}
                  onChange={(e) => setVitalsData(prev => ({ ...prev, respiratoryRate: e.target.value }))}
                />
                <Badge variant="outline" className="px-3 py-2">
                  Normal: 12-20/min
                </Badge>
              </div>
            </div>

            {/* Pain Level */}
            <div className="space-y-2">
              <Label htmlFor="painLevel">Pain Level (0-10 scale)</Label>
              <Select value={vitalsData.painLevel} onValueChange={(value) => setVitalsData(prev => ({ ...prev, painLevel: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select pain level" />
                </SelectTrigger>
                <SelectContent>
                  {[0,1,2,3,4,5,6,7,8,9,10].map(level => (
                    <SelectItem key={level} value={level.toString()}>
                      {level} - {
                        level === 0 ? 'No pain' :
                        level <= 3 ? 'Mild pain' :
                        level <= 6 ? 'Moderate pain' :
                        'Severe pain'
                      }
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Clinical Notes</Label>
              <Textarea
                id="notes"
                placeholder="Additional observations, patient behavior, or concerns..."
                value={vitalsData.notes}
                onChange={(e) => setVitalsData(prev => ({ ...prev, notes: e.target.value }))}
                className="min-h-[100px]"
              />
            </div>

            {/* Validation Errors */}
            {validationErrors.length > 0 && (
              <Alert className="border-orange-200 bg-orange-50">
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
                  Vital signs recorded successfully! The data has been saved to the patient's record.
                </AlertDescription>
              </Alert>
            )}

            {/* Submit Button */}
            <div className="flex gap-2 pt-4">
              <Button 
                onClick={handleSubmit} 
                disabled={isSubmitting || !selectedPatient}
                className="flex-1"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Recording Vitals...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Record Vital Signs
                  </>
                )}
              </Button>
              
              <Button 
                variant="outline" 
                onClick={() => {
                  setVitalsData({
                    temperature: '',
                    bloodPressureSystolic: '',
                    bloodPressureDiastolic: '',
                    heartRate: '',
                    oxygenSaturation: '',
                    respiratoryRate: '',
                    painLevel: '',
                    notes: ''
                  });
                  setValidationErrors([]);
                }}
              >
                Clear Form
              </Button>
            </div>

            {/* Timestamp */}
            <div className="text-xs text-muted-foreground flex items-center gap-1 pt-2 border-t">
              <Clock className="w-3 h-3" />
              Recording time: {new Date().toLocaleString()}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default VitalsRecording;