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
  UserPlus,
  User,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Bed,
  Stethoscope,
  AlertTriangle,
  CheckCircle,
  Save,
  RefreshCw,
  FileText,
  Shield,
  Heart
} from 'lucide-react';
import { useNurseData } from '../hooks/useNurseData';

const PatientAdmission: React.FC = () => {
  const { dashboardData } = useNurseData();
  const [admissionData, setAdmissionData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    
    // Medical Information
    admissionReason: '',
    symptoms: '',
    allergies: '',
    currentMedications: '',
    medicalHistory: '',
    primaryDoctor: '',
    
    // Admission Details
    admissionType: '',
    ward: '',
    roomNumber: '',
    bedNumber: '',
    admissionDate: new Date().toISOString().slice(0, 16),
    priority: '',
    
    // Initial Assessment
    consciousness: '',
    mobility: '',
    painLevel: '',
    
    // Consent and Documentation
    consentSigned: false,
    identityVerified: false,
    insuranceVerified: false,
    belongingsSecured: false,
    
    // Notes
    nurseNotes: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validateAdmission = () => {
    const errors: string[] = [];
    
    // Required personal information
    if (!admissionData.firstName) errors.push('First name is required');
    if (!admissionData.lastName) errors.push('Last name is required');
    if (!admissionData.dateOfBirth) errors.push('Date of birth is required');
    if (!admissionData.gender) errors.push('Gender is required');
    if (!admissionData.phone) errors.push('Phone number is required');
    
    // Required medical information
    if (!admissionData.admissionReason) errors.push('Admission reason is required');
    if (!admissionData.primaryDoctor) errors.push('Primary doctor must be assigned');
    
    // Required admission details
    if (!admissionData.admissionType) errors.push('Admission type is required');
    if (!admissionData.ward) errors.push('Ward assignment is required');
    if (!admissionData.roomNumber) errors.push('Room number is required');
    if (!admissionData.bedNumber) errors.push('Bed number is required');
    
    // Required consents and verifications
    if (!admissionData.consentSigned) errors.push('Patient consent must be obtained');
    if (!admissionData.identityVerified) errors.push('Patient identity must be verified');
    
    return errors;
  };

  const handleSubmit = async () => {
    const errors = validateAdmission();
    setValidationErrors(errors);
    
    if (errors.length > 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    console.log('Patient admission processed:', {
      admissionData,
      admittedBy: 'Current Nurse',
      admittedAt: new Date().toISOString()
    });
    
    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Reset form after success
    setTimeout(() => {
      setSubmitSuccess(false);
      // Reset form data
      setAdmissionData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        phone: '',
        email: '',
        address: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        emergencyContactRelation: '',
        admissionReason: '',
        symptoms: '',
        allergies: '',
        currentMedications: '',
        medicalHistory: '',
        primaryDoctor: '',
        admissionType: '',
        ward: '',
        roomNumber: '',
        bedNumber: '',
        admissionDate: new Date().toISOString().slice(0, 16),
        priority: '',
        consciousness: '',
        mobility: '',
        painLevel: '',
        consentSigned: false,
        identityVerified: false,
        insuranceVerified: false,
        belongingsSecured: false,
        nurseNotes: ''
      });
    }, 4000);
  };

  const availableBeds = dashboardData.wards.reduce((total, ward) => total + ward.availableBeds, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-500" />
            Patient Admission
          </CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              {availableBeds} beds available
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date().toLocaleDateString()}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={admissionData.firstName}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, firstName: e.target.value }))}
                placeholder="John"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={admissionData.lastName}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, lastName: e.target.value }))}
                placeholder="Doe"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input
                id="dateOfBirth"
                type="date"
                value={admissionData.dateOfBirth}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={admissionData.gender} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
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
                value={admissionData.phone}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+1-555-0123"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={admissionData.email}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="john.doe@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={admissionData.address}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, address: e.target.value }))}
                placeholder="123 Main St, City, State"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Emergency Contact
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyContactName">Contact Name</Label>
              <Input
                id="emergencyContactName"
                value={admissionData.emergencyContactName}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, emergencyContactName: e.target.value }))}
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyContactPhone">Contact Phone</Label>
              <Input
                id="emergencyContactPhone"
                value={admissionData.emergencyContactPhone}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, emergencyContactPhone: e.target.value }))}
                placeholder="+1-555-0124"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyContactRelation">Relationship</Label>
              <Select value={admissionData.emergencyContactRelation} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, emergencyContactRelation: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select relationship" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="spouse">Spouse</SelectItem>
                  <SelectItem value="parent">Parent</SelectItem>
                  <SelectItem value="child">Child</SelectItem>
                  <SelectItem value="sibling">Sibling</SelectItem>
                  <SelectItem value="friend">Friend</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5" />
            Medical Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="admissionReason">Reason for Admission *</Label>
            <Textarea
              id="admissionReason"
              value={admissionData.admissionReason}
              onChange={(e) => setAdmissionData(prev => ({ ...prev, admissionReason: e.target.value }))}
              placeholder="Describe the primary reason for admission..."
              className="min-h-[80px]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="symptoms">Current Symptoms</Label>
            <Textarea
              id="symptoms"
              value={admissionData.symptoms}
              onChange={(e) => setAdmissionData(prev => ({ ...prev, symptoms: e.target.value }))}
              placeholder="List current symptoms and their severity..."
              className="min-h-[80px]"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Textarea
                id="allergies"
                value={admissionData.allergies}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, allergies: e.target.value }))}
                placeholder="List any known allergies (medications, food, environmental)..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentMedications">Current Medications</Label>
              <Textarea
                id="currentMedications"
                value={admissionData.currentMedications}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, currentMedications: e.target.value }))}
                placeholder="List current medications with dosages..."
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="medicalHistory">Medical History</Label>
            <Textarea
              id="medicalHistory"
              value={admissionData.medicalHistory}
              onChange={(e) => setAdmissionData(prev => ({ ...prev, medicalHistory: e.target.value }))}
              placeholder="Previous surgeries, chronic conditions, hospitalizations..."
              className="min-h-[80px]"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="primaryDoctor">Assigned Primary Doctor *</Label>
            <Select value={admissionData.primaryDoctor} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, primaryDoctor: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select primary doctor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dr-smith">Dr. John Smith - Internal Medicine</SelectItem>
                <SelectItem value="dr-johnson">Dr. Sarah Johnson - Emergency Medicine</SelectItem>
                <SelectItem value="dr-brown">Dr. Michael Brown - Surgery</SelectItem>
                <SelectItem value="dr-davis">Dr. Emily Davis - Cardiology</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Admission Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bed className="w-5 h-5" />
            Admission Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="admissionType">Admission Type *</Label>
              <Select value={admissionData.admissionType} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, admissionType: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="transfer">Transfer</SelectItem>
                  <SelectItem value="observation">Observation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority Level</Label>
              <Select value={admissionData.priority} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, priority: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="routine">Routine</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="admissionDate">Admission Date & Time</Label>
              <Input
                id="admissionDate"
                type="datetime-local"
                value={admissionData.admissionDate}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, admissionDate: e.target.value }))}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="ward">Ward Assignment *</Label>
              <Select value={admissionData.ward} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, ward: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select ward" />
                </SelectTrigger>
                <SelectContent>
                  {dashboardData.wards.map((ward) => (
                    <SelectItem key={ward.id} value={ward.name} disabled={ward.availableBeds === 0}>
                      {ward.name} ({ward.availableBeds} beds available)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="roomNumber">Room Number *</Label>
              <Input
                id="roomNumber"
                value={admissionData.roomNumber}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, roomNumber: e.target.value }))}
                placeholder="e.g., 201A"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bedNumber">Bed Number *</Label>
              <Input
                id="bedNumber"
                value={admissionData.bedNumber}
                onChange={(e) => setAdmissionData(prev => ({ ...prev, bedNumber: e.target.value }))}
                placeholder="e.g., Bed 1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Initial Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Initial Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="consciousness">Consciousness Level</Label>
              <Select value={admissionData.consciousness} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, consciousness: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alert">Alert and oriented</SelectItem>
                  <SelectItem value="confused">Confused</SelectItem>
                  <SelectItem value="drowsy">Drowsy</SelectItem>
                  <SelectItem value="unconscious">Unconscious</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobility">Mobility Status</Label>
              <Select value={admissionData.mobility} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, mobility: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select mobility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ambulatory">Ambulatory</SelectItem>
                  <SelectItem value="assisted">Assisted walking</SelectItem>
                  <SelectItem value="wheelchair">Wheelchair</SelectItem>
                  <SelectItem value="bedbound">Bed bound</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="painLevel">Pain Level (0-10)</Label>
              <Select value={admissionData.painLevel} onValueChange={(value) => setAdmissionData(prev => ({ ...prev, painLevel: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select pain level" />
                </SelectTrigger>
                <SelectContent>
                  {[0,1,2,3,4,5,6,7,8,9,10].map(level => (
                    <SelectItem key={level} value={level.toString()}>
                      {level} - {
                        level === 0 ? 'No pain' :
                        level <= 3 ? 'Mild' :
                        level <= 6 ? 'Moderate' :
                        'Severe'
                      }
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Consent and Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Consent & Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="identityVerified"
                checked={admissionData.identityVerified}
                onCheckedChange={(checked) => 
                  setAdmissionData(prev => ({ ...prev, identityVerified: !!checked }))
                }
              />
              <Label htmlFor="identityVerified" className="text-sm">
                Patient identity verified (ID checked and confirmed)
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="consentSigned"
                checked={admissionData.consentSigned}
                onCheckedChange={(checked) => 
                  setAdmissionData(prev => ({ ...prev, consentSigned: !!checked }))
                }
              />
              <Label htmlFor="consentSigned" className="text-sm">
                Admission consent form signed by patient or authorized representative
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="insuranceVerified"
                checked={admissionData.insuranceVerified}
                onCheckedChange={(checked) => 
                  setAdmissionData(prev => ({ ...prev, insuranceVerified: !!checked }))
                }
              />
              <Label htmlFor="insuranceVerified" className="text-sm">
                Insurance information verified and pre-authorization obtained (if required)
              </Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="belongingsSecured"
                checked={admissionData.belongingsSecured}
                onCheckedChange={(checked) => 
                  setAdmissionData(prev => ({ ...prev, belongingsSecured: !!checked }))
                }
              />
              <Label htmlFor="belongingsSecured" className="text-sm">
                Patient belongings secured and inventory completed
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nurse Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Admission Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="nurseNotes">Nurse Admission Notes</Label>
            <Textarea
              id="nurseNotes"
              value={admissionData.nurseNotes}
              onChange={(e) => setAdmissionData(prev => ({ ...prev, nurseNotes: e.target.value }))}
              placeholder="Additional observations, patient concerns, family information, or special instructions..."
              className="min-h-[120px]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <p className="font-semibold mb-2">Please correct the following errors:</p>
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
            Patient admission completed successfully! The patient has been assigned to {admissionData.ward} - {admissionData.roomNumber} and all documentation has been recorded.
          </AlertDescription>
        </Alert>
      )}

      {/* Submit Buttons */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting}
              className="flex-1"
              size="lg"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Processing Admission...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Complete Patient Admission
                </>
              )}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={() => {
                if (confirm('Are you sure you want to clear all form data?')) {
                  setAdmissionData({
                    firstName: '',
                    lastName: '',
                    dateOfBirth: '',
                    gender: '',
                    phone: '',
                    email: '',
                    address: '',
                    emergencyContactName: '',
                    emergencyContactPhone: '',
                    emergencyContactRelation: '',
                    admissionReason: '',
                    symptoms: '',
                    allergies: '',
                    currentMedications: '',
                    medicalHistory: '',
                    primaryDoctor: '',
                    admissionType: '',
                    ward: '',
                    roomNumber: '',
                    bedNumber: '',
                    admissionDate: new Date().toISOString().slice(0, 16),
                    priority: '',
                    consciousness: '',
                    mobility: '',
                    painLevel: '',
                    consentSigned: false,
                    identityVerified: false,
                    insuranceVerified: false,
                    belongingsSecured: false,
                    nurseNotes: ''
                  });
                  setValidationErrors([]);
                }
              }}
              size="lg"
            >
              Clear Form
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground flex items-center gap-1 mt-4 pt-4 border-t">
            <Calendar className="w-3 h-3" />
            Admission processed: {new Date().toLocaleString()}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientAdmission;