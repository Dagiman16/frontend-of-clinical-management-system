import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
  Plus,
  FileText,
  TestTube,
  Pill,
  Calendar,
  Users,
  Stethoscope,
  ClipboardList,
  Phone,
  MessageSquare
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
      icon: <Plus className="w-5 h-5" />,
      label: 'New Diagnosis',
      description: 'Create diagnosis for current patient',
      color: 'bg-blue-500 hover:bg-blue-600',
      onClick: () => handleAction('diagnosis')
    },
    {
      icon: <Pill className="w-5 h-5" />,
      label: 'Prescribe Medication',
      description: 'Write new prescription',
      color: 'bg-green-500 hover:bg-green-600',
      onClick: () => handleAction('prescription')
    },
    {
      icon: <TestTube className="w-5 h-5" />,
      label: 'Request Lab Test',
      description: 'Order laboratory investigations',
      color: 'bg-orange-500 hover:bg-orange-600',
      onClick: () => handleAction('labtest')
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: 'Schedule Follow-up',
      description: 'Book next appointment',
      color: 'bg-purple-500 hover:bg-purple-600',
      onClick: () => handleAction('followup')
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: 'Medical Certificate',
      description: 'Issue medical certificate',
      color: 'bg-indigo-500 hover:bg-indigo-600',
      onClick: () => handleAction('certificate')
    },
    {
      icon: <ClipboardList className="w-5 h-5" />,
      label: 'Referral Letter',
      description: 'Refer to specialist',
      color: 'bg-pink-500 hover:bg-pink-600',
      onClick: () => handleAction('referral')
    },
    {
      icon: <Stethoscope className="w-5 h-5" />,
      label: 'Vital Signs',
      description: 'Record patient vitals',
      color: 'bg-red-500 hover:bg-red-600',
      onClick: () => handleAction('vitals')
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      label: 'Patient Notes',
      description: 'Add clinical notes',
      color: 'bg-teal-500 hover:bg-teal-600',
      onClick: () => handleAction('notes')
    }
  ];

  const renderDialog = () => {
    switch (activeDialog) {
      case 'diagnosis':
        return (
          <Dialog open={activeDialog === 'diagnosis'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>New Diagnosis</DialogTitle>
                <DialogDescription>
                  Create a new diagnosis for the current patient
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
                      <SelectItem value="emily">Emily Rodriguez (28F)</SelectItem>
                      <SelectItem value="david">David Wilson (52M)</SelectItem>
                      <SelectItem value="lisa">Lisa Thompson (39F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Primary Diagnosis</Label>
                  <Input
                    id="diagnosis"
                    placeholder="e.g., Hypertension, Type 2 Diabetes"
                    value={formData.diagnosis || ''}
                    onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Clinical Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional observations and notes..."
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Diagnosis</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'prescription':
        return (
          <Dialog open={activeDialog === 'prescription'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>New Prescription</DialogTitle>
                <DialogDescription>
                  Write a new prescription for the patient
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
                      <SelectItem value="emily">Emily Rodriguez (28F)</SelectItem>
                      <SelectItem value="david">David Wilson (52M)</SelectItem>
                      <SelectItem value="lisa">Lisa Thompson (39F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="medication">Medication</Label>
                  <Input
                    id="medication"
                    placeholder="e.g., Lisinopril"
                    value={formData.medication || ''}
                    onChange={(e) => setFormData({...formData, medication: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input
                      id="dosage"
                      placeholder="e.g., 10mg"
                      value={formData.dosage || ''}
                      onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Select onValueChange={(value) => setFormData({...formData, frequency: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="once">Once daily</SelectItem>
                        <SelectItem value="twice">Twice daily</SelectItem>
                        <SelectItem value="thrice">Three times daily</SelectItem>
                        <SelectItem value="asneeded">As needed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration</Label>
                  <Input
                    id="duration"
                    placeholder="e.g., 30 days"
                    value={formData.duration || ''}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instructions">Instructions</Label>
                  <Textarea
                    id="instructions"
                    placeholder="Special instructions for the patient..."
                    value={formData.instructions || ''}
                    onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Write Prescription</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'labtest':
        return (
          <Dialog open={activeDialog === 'labtest'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Request Lab Test</DialogTitle>
                <DialogDescription>
                  Order laboratory investigations for the patient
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
                      <SelectItem value="emily">Emily Rodriguez (28F)</SelectItem>
                      <SelectItem value="david">David Wilson (52M)</SelectItem>
                      <SelectItem value="lisa">Lisa Thompson (39F)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="testtype">Test Type</Label>
                  <Select onValueChange={(value) => setFormData({...formData, testtype: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select test type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cbc">Complete Blood Count</SelectItem>
                      <SelectItem value="lipid">Lipid Panel</SelectItem>
                      <SelectItem value="glucose">Glucose Test</SelectItem>
                      <SelectItem value="thyroid">Thyroid Function</SelectItem>
                      <SelectItem value="cardiac">Cardiac Enzymes</SelectItem>
                      <SelectItem value="hba1c">HbA1c Test</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="urgency">Urgency</Label>
                  <Select onValueChange={(value) => setFormData({...formData, urgency: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select urgency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="stat">STAT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Clinical Indication</Label>
                  <Textarea
                    id="reason"
                    placeholder="Reason for ordering this test..."
                    value={formData.reason || ''}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Order Test</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        );

      case 'vitals':
        return (
          <Dialog open={activeDialog === 'vitals'} onOpenChange={() => setActiveDialog(null)}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Record Vital Signs</DialogTitle>
                <DialogDescription>
                  Record patient's vital signs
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
                      <SelectItem value="emily">Emily Rodriguez (28F)</SelectItem>
                      <SelectItem value="david">David Wilson (52M)</SelectItem>
                      <SelectItem value="lisa">Lisa Thompson (39F)</SelectItem>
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
                    <Label htmlFor="weight">Weight (lbs)</Label>
                    <Input
                      id="weight"
                      placeholder="150"
                      value={formData.weight || ''}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (in)</Label>
                    <Input
                      id="height"
                      placeholder="68"
                      value={formData.height || ''}
                      onChange={(e) => setFormData({...formData, height: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setActiveDialog(null)}>Cancel</Button>
                <Button onClick={handleSubmit}>Save Vitals</Button>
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