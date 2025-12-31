import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  User,
  MapPin,
  Phone,
  Calendar,
  AlertCircle,
  CheckCircle,
  Eye,
  FileText,
  Stethoscope
} from 'lucide-react';

interface Appointment {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  appointmentTime: string;
  visitReason: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
  admissionType: 'OPD' | 'IPD';
  priority: 'normal' | 'urgent' | 'emergency';
  patientPhone?: string;
  roomNumber?: string;
  lastVisit?: string;
}

interface TodaysAppointmentsProps {
  appointments: Appointment[];
  detailed?: boolean;
}

const TodaysAppointments: React.FC<TodaysAppointmentsProps> = ({ 
  appointments, 
  detailed = false 
}) => {
  const [selectedPatient, setSelectedPatient] = useState<Appointment | null>(null);
  const [appointmentStatuses, setAppointmentStatuses] = useState<{[key: string]: string}>({});

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'urgent': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting': return <Clock className="w-4 h-4" />;
      case 'in-progress': return <Stethoscope className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handleViewPatient = (appointment: Appointment) => {
    setSelectedPatient(appointment);
  };

  const handleStartAppointment = (appointmentId: string) => {
    setAppointmentStatuses(prev => ({
      ...prev,
      [appointmentId]: 'in-progress'
    }));
    console.log(`Started appointment ${appointmentId}`);
  };

  const handleViewNotes = (appointment: Appointment) => {
    console.log(`Viewing notes for ${appointment.patientName}`);
    // Here you would open a notes dialog or navigate to notes page
  };

  const getCurrentStatus = (appointment: Appointment) => {
    return appointmentStatuses[appointment.id] || appointment.status;
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center py-8">
        <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No appointments scheduled for today</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {appointments.map((appointment) => {
          const currentStatus = getCurrentStatus(appointment);
          return (
            <Card key={appointment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-blue-100 text-blue-700">
                        {appointment.patientName.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground truncate">
                          {appointment.patientName}
                        </h4>
                        <Badge variant="outline" className="text-xs">
                          {appointment.patientAge}y, {appointment.patientGender}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {appointment.appointmentTime}
                        </div>
                        <Badge className={getPriorityColor(appointment.priority)}>
                          {appointment.priority}
                        </Badge>
                        <Badge variant="outline">
                          {appointment.admissionType}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        <strong>Reason:</strong> {appointment.visitReason}
                      </p>
                      
                      {detailed && (
                        <div className="space-y-1 text-sm text-muted-foreground">
                          {appointment.patientPhone && (
                            <div className="flex items-center gap-1">
                              <Phone className="w-4 h-4" />
                              {appointment.patientPhone}
                            </div>
                          )}
                          {appointment.roomNumber && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              Room {appointment.roomNumber}
                            </div>
                          )}
                          {appointment.lastVisit && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Last visit: {appointment.lastVisit}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={getStatusColor(currentStatus)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(currentStatus)}
                        {currentStatus}
                      </div>
                    </Badge>
                    
                    <div className="flex gap-1">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-8 px-2"
                        onClick={() => handleViewPatient(appointment)}
                        title="View Patient Details"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-8 px-2"
                        onClick={() => handleViewNotes(appointment)}
                        title="View Notes"
                      >
                        <FileText className="w-4 h-4" />
                      </Button>
                      {currentStatus === 'waiting' && (
                        <Button 
                          size="sm" 
                          className="h-8 px-3"
                          onClick={() => handleStartAppointment(appointment.id)}
                        >
                          Start
                        </Button>
                      )}
                      {currentStatus === 'in-progress' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="h-8 px-3 bg-blue-50 text-blue-700 border-blue-200"
                        >
                          In Session
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Patient Details Dialog */}
      <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Patient Details</DialogTitle>
            <DialogDescription>
              Detailed information about the patient
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="bg-blue-100 text-blue-700 text-lg">
                    {selectedPatient.patientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-semibold">{selectedPatient.patientName}</h3>
                  <p className="text-muted-foreground">
                    {selectedPatient.patientAge} years old, {selectedPatient.patientGender}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Appointment Time:</strong>
                  <p>{selectedPatient.appointmentTime}</p>
                </div>
                <div>
                  <strong>Visit Reason:</strong>
                  <p>{selectedPatient.visitReason}</p>
                </div>
                <div>
                  <strong>Priority:</strong>
                  <Badge className={getPriorityColor(selectedPatient.priority)}>
                    {selectedPatient.priority}
                  </Badge>
                </div>
                <div>
                  <strong>Type:</strong>
                  <Badge variant="outline">{selectedPatient.admissionType}</Badge>
                </div>
                {selectedPatient.patientPhone && (
                  <div>
                    <strong>Phone:</strong>
                    <p>{selectedPatient.patientPhone}</p>
                  </div>
                )}
                {selectedPatient.roomNumber && (
                  <div>
                    <strong>Room:</strong>
                    <p>{selectedPatient.roomNumber}</p>
                  </div>
                )}
                {selectedPatient.lastVisit && (
                  <div className="col-span-2">
                    <strong>Last Visit:</strong>
                    <p>{selectedPatient.lastVisit}</p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-2">Quick Actions</h4>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    View History
                  </Button>
                  <Button size="sm" variant="outline">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Start Consultation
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

export default TodaysAppointments;