import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  Building,
  AlertCircle,
  Save,
  X,
  Search
} from 'lucide-react';

interface AppointmentBookingProps {
  onClose?: () => void;
}

const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    // Patient Selection
    patientSearch: '',
    selectedPatient: '',
    
    // Appointment Details
    appointmentDate: '',
    appointmentTime: '',
    duration: '30',
    
    // Provider Selection
    department: '',
    doctor: '',
    
    // Appointment Information
    appointmentType: '',
    priority: 'Normal',
    reason: '',
    notes: '',
    
    // Insurance
    insuranceVerified: false,
    copayRequired: false,
    copayAmount: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Mock patient data for search
  const mockPatients = [
    { id: '1', name: 'John Smith', phone: '+1-555-0101', dob: '1985-03-15' },
    { id: '2', name: 'Sarah Johnson', phone: '+1-555-0103', dob: '1992-07-22' },
    { id: '3', name: 'Michael Brown', phone: '+1-555-0105', dob: '1978-11-08' },
    { id: '4', name: 'Emily Davis', phone: '+1-555-0107', dob: '1995-05-12' },
    { id: '5', name: 'David Wilson', phone: '+1-555-0109', dob: '1960-09-30' }
  ];

  // Mock doctors by department
  const doctorsByDepartment = {
    'Internal Medicine': [
      { id: 'doc1', name: 'Dr. Sarah Johnson', availability: 'Available' },
      { id: 'doc6', name: 'Dr. Robert Chen', availability: 'Busy' }
    ],
    'Cardiology': [
      { id: 'doc2', name: 'Dr. Michael Brown', availability: 'Available' }
    ],
    'Orthopedics': [
      { id: 'doc3', name: 'Dr. Emily Davis', availability: 'Available' }
    ],
    'Dermatology': [
      { id: 'doc4', name: 'Dr. David Wilson', availability: 'Available' }
    ],
    'Emergency': [
      { id: 'doc5', name: 'Dr. Lisa Anderson', availability: 'Available' }
    ]
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handlePatientSearch = (searchTerm: string) => {
    handleInputChange('patientSearch', searchTerm);
    
    if (searchTerm.length >= 2) {
      const results = mockPatients.filter(patient => 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.phone.includes(searchTerm)
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const selectPatient = (patient: any) => {
    setFormData(prev => ({
      ...prev,
      patientSearch: patient.name,
      selectedPatient: patient.id
    }));
    setSearchResults([]);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required fields validation
    if (!formData.selectedPatient) newErrors.selectedPatient = 'Please select a patient';
    if (!formData.appointmentDate) newErrors.appointmentDate = 'Appointment date is required';
    if (!formData.appointmentTime) newErrors.appointmentTime = 'Appointment time is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.doctor) newErrors.doctor = 'Doctor is required';
    if (!formData.appointmentType) newErrors.appointmentType = 'Appointment type is required';
    if (!formData.reason.trim()) newErrors.reason = 'Reason for visit is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    console.log('Booking appointment:', formData);
    
    // Mock booking process
    const selectedPatient = mockPatients.find(p => p.id === formData.selectedPatient);
    const selectedDoctor = Object.values(doctorsByDepartment)
      .flat()
      .find(d => d.id === formData.doctor);
    
    alert(`Appointment booked successfully!\n\nPatient: ${selectedPatient?.name}\nDoctor: ${selectedDoctor?.name}\nDate: ${formData.appointmentDate}\nTime: ${formData.appointmentTime}\nAppointment ID: APT${Date.now()}`);
    
    // Reset form
    setFormData({
      patientSearch: '',
      selectedPatient: '',
      appointmentDate: '',
      appointmentTime: '',
      duration: '30',
      department: '',
      doctor: '',
      appointmentType: '',
      priority: 'Normal',
      reason: '',
      notes: '',
      insuranceVerified: false,
      copayRequired: false,
      copayAmount: ''
    });
    
    if (onClose) onClose();
  };

  const handleCancel = () => {
    if (onClose) onClose();
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  };

  const availableDoctors = formData.department ? doctorsByDepartment[formData.department as keyof typeof doctorsByDepartment] || [] : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Patient Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="w-5 h-5" />
            Patient Selection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="patientSearch">Search Patient *</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="patientSearch"
                placeholder="Search by name or phone number..."
                value={formData.patientSearch}
                onChange={(e) => handlePatientSearch(e.target.value)}
                className={`pl-10 ${errors.selectedPatient ? 'border-red-500' : ''}`}
              />
            </div>
            {errors.selectedPatient && <p className="text-sm text-red-500">{errors.selectedPatient}</p>}
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="border rounded-md bg-background max-h-40 overflow-y-auto">
                {searchResults.map((patient) => (
                  <button
                    key={patient.id}
                    type="button"
                    onClick={() => selectPatient(patient)}
                    className="w-full text-left p-3 hover:bg-muted border-b last:border-b-0 transition-colors"
                  >
                    <div className="font-medium">{patient.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {patient.phone} • DOB: {patient.dob}
                    </div>
                  </button>
                ))}
              </div>
            )}
            
            {formData.patientSearch && searchResults.length === 0 && formData.patientSearch.length >= 2 && (
              <div className="text-sm text-muted-foreground p-2 border rounded">
                No patients found. <Button variant="link" className="p-0 h-auto">Register new patient</Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Appointment Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Calendar className="w-5 h-5" />
            Appointment Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="appointmentDate">Date *</Label>
              <Input
                id="appointmentDate"
                type="date"
                value={formData.appointmentDate}
                onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={errors.appointmentDate ? 'border-red-500' : ''}
              />
              {errors.appointmentDate && <p className="text-sm text-red-500">{errors.appointmentDate}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="appointmentTime">Time *</Label>
              <Select value={formData.appointmentTime} onValueChange={(value) => handleInputChange('appointmentTime', value)}>
                <SelectTrigger className={errors.appointmentTime ? 'border-red-500' : ''}>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {generateTimeSlots().map((time) => (
                    <SelectItem key={time} value={time}>{time}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.appointmentTime && <p className="text-sm text-red-500">{errors.appointmentTime}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Select value={formData.duration} onValueChange={(value) => handleInputChange('duration', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="45">45 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                  <SelectItem value="90">90 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Provider Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Stethoscope className="w-5 h-5" />
            Provider Selection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="department">Department *</Label>
            <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
              <SelectTrigger className={errors.department ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Internal Medicine">Internal Medicine</SelectItem>
                <SelectItem value="Cardiology">Cardiology</SelectItem>
                <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                <SelectItem value="Dermatology">Dermatology</SelectItem>
                <SelectItem value="Emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            {errors.department && <p className="text-sm text-red-500">{errors.department}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="doctor">Doctor *</Label>
            <Select 
              value={formData.doctor} 
              onValueChange={(value) => handleInputChange('doctor', value)}
              disabled={!formData.department}
            >
              <SelectTrigger className={errors.doctor ? 'border-red-500' : ''}>
                <SelectValue placeholder={formData.department ? "Select doctor" : "Select department first"} />
              </SelectTrigger>
              <SelectContent>
                {availableDoctors.map((doctor) => (
                  <SelectItem key={doctor.id} value={doctor.id}>
                    <div className="flex items-center justify-between w-full">
                      <span>{doctor.name}</span>
                      <span className={`ml-2 text-xs ${doctor.availability === 'Available' ? 'text-green-600' : 'text-orange-600'}`}>
                        {doctor.availability}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.doctor && <p className="text-sm text-red-500">{errors.doctor}</p>}
          </div>
        </CardContent>
      </Card>

      {/* Appointment Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Building className="w-5 h-5" />
            Appointment Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="appointmentType">Appointment Type *</Label>
            <Select value={formData.appointmentType} onValueChange={(value) => handleInputChange('appointmentType', value)}>
              <SelectTrigger className={errors.appointmentType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select appointment type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Consultation">Consultation</SelectItem>
                <SelectItem value="Follow-up">Follow-up</SelectItem>
                <SelectItem value="Procedure">Procedure</SelectItem>
                <SelectItem value="Emergency">Emergency</SelectItem>
                <SelectItem value="Walk-in">Walk-in</SelectItem>
              </SelectContent>
            </Select>
            {errors.appointmentType && <p className="text-sm text-red-500">{errors.appointmentType}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Visit *</Label>
            <Textarea
              id="reason"
              placeholder="Describe the reason for this appointment..."
              value={formData.reason}
              onChange={(e) => handleInputChange('reason', e.target.value)}
              rows={3}
              className={errors.reason ? 'border-red-500' : ''}
            />
            {errors.reason && <p className="text-sm text-red-500">{errors.reason}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Any additional information or special requirements..."
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Insurance Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <AlertCircle className="w-5 h-5" />
            Insurance & Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="insuranceVerified"
              checked={formData.insuranceVerified}
              onChange={(e) => handleInputChange('insuranceVerified', e.target.checked.toString())}
              className="rounded"
            />
            <Label htmlFor="insuranceVerified">Insurance verified</Label>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="copayRequired"
              checked={formData.copayRequired}
              onChange={(e) => handleInputChange('copayRequired', e.target.checked.toString())}
              className="rounded"
            />
            <Label htmlFor="copayRequired">Copay required</Label>
          </div>

          {formData.copayRequired === 'true' && (
            <div className="space-y-2">
              <Label htmlFor="copayAmount">Copay Amount</Label>
              <Input
                id="copayAmount"
                type="number"
                placeholder="0.00"
                value={formData.copayAmount}
                onChange={(e) => handleInputChange('copayAmount', e.target.value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={handleCancel}>
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit">
          <Save className="w-4 h-4 mr-2" />
          Book Appointment
        </Button>
      </div>
    </form>
  );
};

export default AppointmentBooking;