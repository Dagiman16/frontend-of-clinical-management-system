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
import {
  Clock,
  User,
  Phone,
  AlertCircle,
  CheckCircle,
  Calendar,
  MapPin,
  CreditCard,
  Shield
} from 'lucide-react';
import { Appointment } from '../types';

interface TodayAppointmentsProps {
  appointments: Appointment[];
}

const TodayAppointments: React.FC<TodayAppointmentsProps> = ({ appointments }) => {
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Confirmed': return 'bg-green-100 text-green-800 border-green-200';
      case 'Checked-in': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'In-progress': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      case 'No-show': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Emergency': return 'text-red-600';
      case 'Urgent': return 'text-orange-600';
      case 'Normal': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const handleCheckIn = (appointment: Appointment) => {
    console.log('Checking in patient:', appointment.patientName);
    // Mock check-in action
    alert(`${appointment.patientName} has been checked in successfully!`);
  };

  const handleConfirm = (appointment: Appointment) => {
    console.log('Confirming appointment:', appointment.id);
    // Mock confirmation action
    alert(`Appointment for ${appointment.patientName} has been confirmed!`);
  };

  const handleCall = (phone: string) => {
    console.log('Calling patient:', phone);
    // Mock call action
    alert(`Calling ${phone}...`);
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No appointments scheduled for today</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {appointments.map((appointment) => (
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
                    className={`text-xs ${getStatusColor(appointment.status)}`}
                  >
                    {appointment.status}
                  </Badge>
                  {appointment.priority !== 'Normal' && (
                    <AlertCircle className={`w-4 h-4 ${getPriorityColor(appointment.priority)}`} />
                  )}
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{appointment.appointmentTime} ({appointment.duration} min)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{appointment.doctorName} - {appointment.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{appointment.reason}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  {appointment.insuranceVerified ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <Shield className="w-3 h-3" />
                      <span className="text-xs">Insurance OK</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-orange-600">
                      <Shield className="w-3 h-3" />
                      <span className="text-xs">Verify Insurance</span>
                    </div>
                  )}
                  
                  {appointment.copayCollected ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <CreditCard className="w-3 h-3" />
                      <span className="text-xs">Copay Paid</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-orange-600">
                      <CreditCard className="w-3 h-3" />
                      <span className="text-xs">Collect ${appointment.copayAmount?.replace('$', '')}</span>
                    </div>
                  )}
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
                      Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Appointment Details</DialogTitle>
                      <DialogDescription>
                        {appointment.patientName} - {appointment.appointmentDate}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Time:</span>
                          <p>{appointment.appointmentTime}</p>
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span>
                          <p>{appointment.duration} minutes</p>
                        </div>
                        <div>
                          <span className="font-medium">Doctor:</span>
                          <p>{appointment.doctorName}</p>
                        </div>
                        <div>
                          <span className="font-medium">Department:</span>
                          <p>{appointment.department}</p>
                        </div>
                        <div>
                          <span className="font-medium">Type:</span>
                          <p>{appointment.type}</p>
                        </div>
                        <div>
                          <span className="font-medium">Priority:</span>
                          <p className={getPriorityColor(appointment.priority)}>
                            {appointment.priority}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <span className="font-medium">Reason:</span>
                        <p className="text-sm text-muted-foreground mt-1">
                          {appointment.reason}
                        </p>
                      </div>

                      <div>
                        <span className="font-medium">Patient Phone:</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm">{appointment.patientPhone}</span>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleCall(appointment.patientPhone)}
                          >
                            <Phone className="w-3 h-3 mr-1" />
                            Call
                          </Button>
                        </div>
                      </div>

                      {appointment.notes && (
                        <div>
                          <span className="font-medium">Notes:</span>
                          <p className="text-sm text-muted-foreground mt-1">
                            {appointment.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>

                {appointment.status === 'Scheduled' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleConfirm(appointment)}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Confirm
                  </Button>
                )}

                {(appointment.status === 'Confirmed' || appointment.status === 'Scheduled') && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleCheckIn(appointment)}
                  >
                    Check In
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

export default TodayAppointments;