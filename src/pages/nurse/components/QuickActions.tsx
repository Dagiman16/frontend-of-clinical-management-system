import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Thermometer,
  Heart,
  Pill,
  UserPlus,
  UserMinus,
  Bed,
  ClipboardList,
  Activity,
  AlertTriangle,
  Stethoscope,
  FileText,
  Phone
} from 'lucide-react';

const QuickActions: React.FC = () => {
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});

  const handleAction = (actionType: string) => {
    setActiveDialog(actionType);
    setFormData({});
  };

  const handleSubmit = () => {
    console.log(`${activeDialog} submitted:`, formData);
    // Here you would normally send data to API
    setActiveDialog(null);
    setFormData({});
  };

  const actions = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: 'Record Vitals',
      description: 'Record patient vital signs',
      color: 'bg-blue-500 hover:bg-blue-600',
      onClick: () => handleAction('vitals')
    },
    {
      icon: <Pill className="w-5 h-5" />,
      label: 'Give Medication',
      description: 'Administer prescribed medication',
      color: 'bg-green-500 hover:bg-green-600',
      onClick: () => handleAction('medication')
    },
    {
      icon: <Activity className="w-5 h-5" />,
      label: 'Update Status',
      description: 'Update patient condition',
      color: 'bg-orange-500 hover:bg-orange-600',
      onClick: () => handleAction('status')
    },
    {
      icon: <UserPlus className="w-5 h-5" />,
      label: 'Admit Patient',
      description: 'Process patient admission',
      color: 'bg-purple-500 hover:bg-purple-600',
      onClick: () => handleAction('admit')
    },
    {
      icon: <UserMinus className="w-5 h-5" />,
      label: 'Discharge Patient',
      description: 'Process patient discharge',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      onClick: () => handleAction('discharge')
    },
    {
      icon: <Bed className="w-5 h-5" />,
      label: 'Assign Bed',
      description: 'Assign bed to patient',
      color: 'bg-pink-500 hover:bg-pink-600',
      onClick: () => handleAction('bed')
    },
    {
      icon: <ClipboardList className="w-5 h-5" />,
      label: 'Care Notes',
      description: 'Add nursing notes',
      color: 'bg-teal-500 hover:bg-teal-600',
      onClick: () => handleAction('notes')
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Call Doctor',
      description: 'Contact assigned doctor',
      color: 'bg-red-500 hover:bg-red-600',
      onClick: () => handleAction('call')
    }
  ];

  const renderDialog = () => {
    switch (activeDialog) {
      case 'vitals':
        return (
          <Dialog open={activeDialog === 'vitals'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Record Vital Signs</DialogTitle>
                <DialogDescription>
                  Record patient's current vital signs
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C)</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperature (°F)</Label>
                    <Input
                      id="temperature"
                      placeholder="98.6"
                      value={formData.temperature || ''}
                      onChange={(e) => setFormData({...formData, temperature: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heartrate">Heart Rate (bpm)</Label>
                    <Input
                      id="heartrate"
                      placeholder="72"
                      value={formData.heartrate || ''}
                      onChange={(e) => setFormData({...formData, heartrate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodpressure">Blood Pressure</Label>
                  <Input
                    id="bloodpressure"
                    placeholder="120/80"
                    value={formData.bloodpressure || ''}
                    onChange={(e) => setFormData({...formData, bloodpressure: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="oxygen">O2 Saturation (%)</Label>
                    <Input
                      id="oxygen"
                      placeholder="98"
                      value={formData.oxygen || ''}
                      onChange={(e) => setFormData({...formData, oxygen: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="respiratory">Respiratory Rate</Label>
                    <Input
                      id="respiratory"
                      placeholder="16"
                      value={formData.respiratory || ''}
                      onChange={(e) => setFormData({...formData, respiratory: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pain">Pain Level (0-10)</Label>
                  <Select onValueChange={(value) => setFormData({...formData, pain: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select pain level" />
                    </SelectTrigger>
                    <SelectContent>
                      {[0,1,2,3,4,5,6,7,8,9,10].map(level => (
                        <SelectItem key={level} value={level.toString()}>{level} - {
                          level === 0 ? 'No pain' :
                          level <= 3 ? 'Mild' :
                          level <= 6 ? 'Moderate' :
                          'Severe'
                        }</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Record Vitals</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'medication':
        return (
          <Dialog open={activeDialog === 'medication'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Administer Medication</DialogTitle>
                <DialogDescription>
                  Record medication administration
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C)</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="medication">Medication</Label>
                  <Select onValueChange={(value) => setFormData({...formData, medication: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select medication" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aspirin">Aspirin 325mg</SelectItem>
                      <SelectItem value="metoprolol">Metoprolol 50mg</SelectItem>
                      <SelectItem value="amoxicillin">Amoxicillin 500mg</SelectItem>
                      <SelectItem value="morphine">Morphine 2mg</SelectItem>
                      <SelectItem value="vancomycin">Vancomycin 1g</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage Given</Label>
                    <Input
                      id="dosage"
                      placeholder="e.g., 1 tablet"
                      value={formData.dosage || ''}
                      onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="route">Route</Label>
                    <Select onValueChange={(value) => setFormData({...formData, route: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select route" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="oral">Oral</SelectItem>
                        <SelectItem value="iv">Intravenous</SelectItem>
                        <SelectItem value="im">Intramuscular</SelectItem>
                        <SelectItem value="topical">Topical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Administration Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any observations or patient response..."
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Record Administration</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'status':
        return (
          <Dialog open={activeDialog === 'status'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Update Patient Status</DialogTitle>
                <DialogDescription>
                  Update patient's current condition and status
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C)</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="condition">Condition</Label>
                  <Select onValueChange={(value) => setFormData({...formData, condition: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stable">Stable</SelectItem>
                      <SelectItem value="improving">Improving</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="deteriorating">Deteriorating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobility">Mobility Level</Label>
                  <Select onValueChange={(value) => setFormData({...formData, mobility: value})}>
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
                  <Label htmlFor="consciousness">Consciousness Level</Label>
                  <Select onValueChange={(value) => setFormData({...formData, consciousness: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select consciousness level" />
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
                  <Label htmlFor="notes">Status Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional observations about patient status..."
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Update Status</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'admit':
        return (
          <Dialog open={activeDialog === 'admit'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Admit Patient</DialogTitle>
                <DialogDescription>
                  Process new patient admission
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName || ''}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName || ''}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="35"
                      value={formData.age || ''}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select onValueChange={(value) => setFormData({...formData, gender: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ward">Ward</Label>
                  <Select onValueChange={(value) => setFormData({...formData, ward: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ward" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="icu">ICU</SelectItem>
                      <SelectItem value="general">General Ward</SelectItem>
                      <SelectItem value="maternity">Maternity</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Admission Reason</Label>
                  <Textarea
                    id="reason"
                    placeholder="Reason for admission..."
                    value={formData.reason || ''}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Admit Patient</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'discharge':
        return (
          <Dialog open={activeDialog === 'discharge'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Patient Discharge</DialogTitle>
                <DialogDescription>
                  Process patient discharge procedures
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient to Discharge</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C)</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dischargeType">Discharge Type</Label>
                  <Select onValueChange={(value) => setFormData({...formData, dischargeType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select discharge type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="transfer">Transfer to another facility</SelectItem>
                      <SelectItem value="ama">Against Medical Advice (AMA)</SelectItem>
                      <SelectItem value="deceased">Deceased</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dischargeDate">Discharge Date & Time</Label>
                  <Input
                    id="dischargeDate"
                    type="datetime-local"
                    value={formData.dischargeDate || new Date().toISOString().slice(0, 16)}
                    onChange={(e) => setFormData({...formData, dischargeDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="followUpInstructions">Follow-up Instructions</Label>
                  <Textarea
                    id="followUpInstructions"
                    placeholder="Discharge instructions, follow-up appointments, medication instructions..."
                    value={formData.followUpInstructions || ''}
                    onChange={(e) => setFormData({...formData, followUpInstructions: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transportArrangement">Transportation</Label>
                  <Select onValueChange={(value) => setFormData({...formData, transportArrangement: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select transportation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="family">Family pickup</SelectItem>
                      <SelectItem value="taxi">Taxi</SelectItem>
                      <SelectItem value="ambulance">Ambulance</SelectItem>
                      <SelectItem value="wheelchair">Wheelchair to lobby</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Process Discharge</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'bed':
        return (
          <Dialog open={activeDialog === 'bed'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Assign Bed</DialogTitle>
                <DialogDescription>
                  Assign or transfer patient to a bed
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (Currently: 201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (Currently: 105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (Currently: 302C)</SelectItem>
                      <SelectItem value="new">New Patient (Admission)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ward">Target Ward</Label>
                  <Select onValueChange={(value) => setFormData({...formData, ward: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select ward" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="icu">ICU (4 beds available)</SelectItem>
                      <SelectItem value="general">General Ward (5 beds available)</SelectItem>
                      <SelectItem value="maternity">Maternity (2 beds available)</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics (6 beds available)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="roomNumber">Room Number</Label>
                    <Input
                      id="roomNumber"
                      placeholder="e.g., 201A"
                      value={formData.roomNumber || ''}
                      onChange={(e) => setFormData({...formData, roomNumber: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bedNumber">Bed Number</Label>
                    <Input
                      id="bedNumber"
                      placeholder="e.g., Bed 1"
                      value={formData.bedNumber || ''}
                      onChange={(e) => setFormData({...formData, bedNumber: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="transferReason">Reason for Assignment/Transfer</Label>
                  <Textarea
                    id="transferReason"
                    placeholder="Reason for bed assignment or transfer..."
                    value={formData.transferReason || ''}
                    onChange={(e) => setFormData({...formData, transferReason: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Assign Bed</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'notes':
        return (
          <Dialog open={activeDialog === 'notes'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Add Care Notes</DialogTitle>
                <DialogDescription>
                  Document nursing care and patient observations
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A)</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B)</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C)</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="noteType">Note Type</Label>
                  <Select onValueChange={(value) => setFormData({...formData, noteType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select note type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="assessment">Assessment Note</SelectItem>
                      <SelectItem value="intervention">Intervention Note</SelectItem>
                      <SelectItem value="response">Patient Response</SelectItem>
                      <SelectItem value="education">Patient Education</SelectItem>
                      <SelectItem value="discharge">Discharge Planning</SelectItem>
                      <SelectItem value="incident">Incident Report</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="careNotes">Care Notes</Label>
                  <Textarea
                    id="careNotes"
                    placeholder="Document patient care activities, observations, interventions, and patient responses..."
                    value={formData.careNotes || ''}
                    onChange={(e) => setFormData({...formData, careNotes: e.target.value})}
                    className="min-h-[120px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="followUpRequired">Follow-up Required</Label>
                  <Select onValueChange={(value) => setFormData({...formData, followUpRequired: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select follow-up requirement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No follow-up required</SelectItem>
                      <SelectItem value="next-shift">Next shift follow-up</SelectItem>
                      <SelectItem value="doctor">Doctor notification required</SelectItem>
                      <SelectItem value="family">Family notification required</SelectItem>
                      <SelectItem value="specialist">Specialist consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Care Notes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'call':
        return (
          <Dialog open={activeDialog === 'call'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Contact Doctor</DialogTitle>
                <DialogDescription>
                  Request doctor consultation or report urgent matters
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select onValueChange={(value) => setFormData({...formData, patient: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sarah">Sarah Johnson (201A) - Dr. Smith</SelectItem>
                      <SelectItem value="michael">Michael Chen (105B) - Dr. Wilson</SelectItem>
                      <SelectItem value="emily">Emily Rodriguez (302C) - Dr. Brown</SelectItem>
                      <SelectItem value="robert">Robert Wilson (201B) - Dr. Smith</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select onValueChange={(value) => setFormData({...formData, urgency: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="emergency">Emergency - Immediate response needed</SelectItem>
                      <SelectItem value="urgent">Urgent - Response within 30 minutes</SelectItem>
                      <SelectItem value="routine">Routine - Response within 2 hours</SelectItem>
                      <SelectItem value="information">Information only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Contact</Label>
                  <Select onValueChange={(value) => setFormData({...formData, reason: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vitals">Abnormal vital signs</SelectItem>
                      <SelectItem value="pain">Patient pain management</SelectItem>
                      <SelectItem value="medication">Medication question</SelectItem>
                      <SelectItem value="condition">Change in condition</SelectItem>
                      <SelectItem value="family">Family concerns</SelectItem>
                      <SelectItem value="discharge">Discharge planning</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message for Doctor</Label>
                  <Textarea
                    id="message"
                    placeholder="Describe the situation, patient status, and what assistance is needed..."
                    value={formData.message || ''}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="min-h-[100px]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contactMethod">Preferred Contact Method</Label>
                  <Select onValueChange={(value) => setFormData({...formData, contactMethod: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select contact method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">Phone call</SelectItem>
                      <SelectItem value="pager">Pager</SelectItem>
                      <SelectItem value="system">Hospital messaging system</SelectItem>
                      <SelectItem value="person">In-person consultation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Send Request</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-auto p-3 flex flex-col items-center gap-2 hover:shadow-md transition-all"
            onClick={action.onClick}
          >
            <div className={`p-2 rounded-lg text-white ${action.color}`}>
              {action.icon}
            </div>
            <div className="text-center">
              <div className="font-medium text-sm">{action.label}</div>
              <div className="text-xs text-muted-foreground">{action.description}</div>
            </div>
          </Button>
        ))}
      </div>
      {renderDialog()}
    </>
  );
};

export default QuickActions;