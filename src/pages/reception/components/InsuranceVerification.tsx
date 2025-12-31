import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Phone,
  CreditCard,
  FileText,
  Clock,
  User
} from 'lucide-react';
import { Appointment } from '../types';

interface InsuranceVerificationProps {
  appointments: Appointment[];
}

const InsuranceVerification: React.FC<InsuranceVerificationProps> = ({ appointments }) => {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [verificationNotes, setVerificationNotes] = useState('');
  const [copayAmount, setCopayAmount] = useState('');

  const handleVerifyInsurance = (appointment: Appointment) => {
    console.log('Verifying insurance for:', appointment.patientName);
    console.log('Notes:', verificationNotes);
    alert(`Insurance verified for ${appointment.patientName}!`);
    setVerificationNotes('');
  };

  const handleCollectCopay = (appointment: Appointment) => {
    console.log('Collecting copay for:', appointment.patientName, 'Amount:', copayAmount);
    alert(`Copay of $${copayAmount} collected from ${appointment.patientName}!`);
    setCopayAmount('');
  };

  const handleCallInsurance = (appointment: Appointment) => {
    console.log('Calling insurance provider for:', appointment.patientName);
    alert('Calling insurance provider...');
  };

  const getInsuranceStatus = (appointment: Appointment) => {
    if (appointment.insuranceVerified && appointment.copayCollected) {
      return { status: 'Complete', color: 'bg-green-100 text-green-800 border-green-200', icon: <CheckCircle className="w-4 h-4" /> };
    } else if (appointment.insuranceVerified && !appointment.copayCollected) {
      return { status: 'Copay Pending', color: 'bg-orange-100 text-orange-800 border-orange-200', icon: <CreditCard className="w-4 h-4" /> };
    } else if (!appointment.insuranceVerified) {
      return { status: 'Verification Needed', color: 'bg-red-100 text-red-800 border-red-200', icon: <AlertTriangle className="w-4 h-4" /> };
    }
    return { status: 'Unknown', color: 'bg-gray-100 text-gray-800 border-gray-200', icon: <XCircle className="w-4 h-4" /> };
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>All insurance verifications complete</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {appointments.map((appointment) => {
        const insuranceStatus = getInsuranceStatus(appointment);
        
        return (
          <Card key={appointment.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-foreground truncate">
                      {appointment.patientName}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${insuranceStatus.color}`}
                    >
                      <span className="flex items-center gap-1">
                        {insuranceStatus.icon}
                        {insuranceStatus.status}
                      </span>
                    </Badge>
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{appointment.appointmentTime} - {appointment.doctorName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{appointment.type} - {appointment.department}</span>
                    </div>
                    {appointment.copayAmount && (
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>Copay: {appointment.copayAmount}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4 mt-2 text-xs">
                    <div className={`flex items-center gap-1 ${appointment.insuranceVerified ? 'text-green-600' : 'text-red-600'}`}>
                      {appointment.insuranceVerified ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      <span>Insurance {appointment.insuranceVerified ? 'Verified' : 'Pending'}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${appointment.copayCollected ? 'text-green-600' : 'text-orange-600'}`}>
                      {appointment.copayCollected ? <CheckCircle className="w-3 h-3" /> : <CreditCard className="w-3 h-3" />}
                      <span>Copay {appointment.copayCollected ? 'Collected' : 'Pending'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedAppointment(appointment)}
                      >
                        <Shield className="w-3 h-3 mr-1" />
                        Verify
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Insurance Verification</DialogTitle>
                        <DialogDescription>
                          {appointment.patientName} - {appointment.appointmentDate}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Patient:</span>
                            <p>{appointment.patientName}</p>
                          </div>
                          <div>
                            <span className="font-medium">Phone:</span>
                            <p>{appointment.patientPhone}</p>
                          </div>
                          <div>
                            <span className="font-medium">Appointment:</span>
                            <p>{appointment.appointmentTime}</p>
                          </div>
                          <div>
                            <span className="font-medium">Copay:</span>
                            <p>{appointment.copayAmount || 'TBD'}</p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {!appointment.insuranceVerified && (
                            <div className="space-y-2">
                              <Label htmlFor="verification-notes">Verification Notes</Label>
                              <Textarea
                                id="verification-notes"
                                placeholder="Enter insurance verification details..."
                                value={verificationNotes}
                                onChange={(e) => setVerificationNotes(e.target.value)}
                                rows={3}
                              />
                              <div className="flex gap-2">
                                <Button 
                                  className="flex-1"
                                  onClick={() => handleVerifyInsurance(appointment)}
                                >
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Verify Insurance
                                </Button>
                                <Button 
                                  variant="outline"
                                  onClick={() => handleCallInsurance(appointment)}
                                >
                                  <Phone className="w-4 h-4 mr-2" />
                                  Call
                                </Button>
                              </div>
                            </div>
                          )}

                          {appointment.insuranceVerified && !appointment.copayCollected && (
                            <div className="space-y-2">
                              <Label htmlFor="copay-amount">Copay Amount</Label>
                              <div className="flex gap-2">
                                <Input
                                  id="copay-amount"
                                  type="number"
                                  placeholder="0.00"
                                  value={copayAmount}
                                  onChange={(e) => setCopayAmount(e.target.value)}
                                />
                                <Button 
                                  onClick={() => handleCollectCopay(appointment)}
                                  disabled={!copayAmount}
                                >
                                  <CreditCard className="w-4 h-4 mr-2" />
                                  Collect
                                </Button>
                              </div>
                            </div>
                          )}

                          {appointment.insuranceVerified && appointment.copayCollected && (
                            <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg text-center">
                              <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                              <p className="text-sm text-green-800 dark:text-green-200 font-medium">
                                Insurance verified and copay collected
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="pt-4 border-t">
                          <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Quick Actions
                          </h4>
                          <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" size="sm">
                              View Policy
                            </Button>
                            <Button variant="outline" size="sm">
                              Print Forms
                            </Button>
                            <Button variant="outline" size="sm">
                              Check Benefits
                            </Button>
                            <Button variant="outline" size="sm">
                              Prior Auth
                            </Button>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {!appointment.insuranceVerified && (
                    <Button 
                      variant="destructive" 
                      size="sm"
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Urgent
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default InsuranceVerification;