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
  Clock,
  User,
  MapPin,
  CheckCircle,
  XCircle,
  Timer,
  AlertCircle,
  Phone,
  Edit3
} from 'lucide-react';
import { CheckInOut } from '../types';

interface PatientCheckInProps {
  checkInOuts: CheckInOut[];
}

const PatientCheckIn: React.FC<PatientCheckInProps> = ({ checkInOuts }) => {
  const [selectedCheckIn, setSelectedCheckIn] = useState<CheckInOut | null>(null);
  const [checkOutNotes, setCheckOutNotes] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Waiting': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Called': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'In-session': return 'bg-green-100 text-green-800 border-green-200';
      case 'Completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Left': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Waiting': return <Timer className="w-4 h-4 text-yellow-600" />;
      case 'Called': return <Phone className="w-4 h-4 text-blue-600" />;
      case 'In-session': return <User className="w-4 h-4 text-green-600" />;
      case 'Completed': return <CheckCircle className="w-4 h-4 text-gray-600" />;
      case 'Left': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };

  const handleCallPatient = (checkIn: CheckInOut) => {
    console.log('Calling patient:', checkIn.patientName);
    alert(`Calling ${checkIn.patientName} to examination room...`);
  };

  const handleCheckOut = (checkIn: CheckInOut) => {
    console.log('Checking out patient:', checkIn.patientName, 'Notes:', checkOutNotes);
    alert(`${checkIn.patientName} has been checked out successfully!`);
    setCheckOutNotes('');
  };

  const handleUpdateRoom = (checkIn: CheckInOut, newRoom: string) => {
    console.log('Updating room for:', checkIn.patientName, 'New room:', newRoom);
    alert(`${checkIn.patientName} moved to ${newRoom}`);
  };

  if (checkInOuts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No patients checked in</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {checkInOuts.map((checkIn) => (
        <Card key={checkIn.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-foreground truncate">
                    {checkIn.patientName}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(checkIn.status)}`}
                  >
                    <span className="flex items-center gap-1">
                      {getStatusIcon(checkIn.status)}
                      {checkIn.status}
                    </span>
                  </Badge>
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  {checkIn.checkInTime && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Checked in at {checkIn.checkInTime}</span>
                    </div>
                  )}
                  
                  {checkIn.waitingTime && (
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4" />
                      <span>Waiting: {checkIn.waitingTime}</span>
                    </div>
                  )}
                  
                  {checkIn.roomNumber && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{checkIn.roomNumber}</span>
                    </div>
                  )}
                </div>

                {checkIn.notes && (
                  <div className="mt-2 p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Notes: </span>
                    {checkIn.notes}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedCheckIn(checkIn)}
                    >
                      <Edit3 className="w-3 h-3 mr-1" />
                      Manage
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Manage Patient Check-In</DialogTitle>
                      <DialogDescription>
                        {checkIn.patientName}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Status:</span>
                          <Badge 
                            variant="outline" 
                            className={`mt-1 ${getStatusColor(checkIn.status)}`}
                          >
                            {checkIn.status}
                          </Badge>
                        </div>
                        <div>
                          <span className="font-medium">Check-in Time:</span>
                          <p>{checkIn.checkInTime || 'Not checked in'}</p>
                        </div>
                        {checkIn.waitingTime && (
                          <div>
                            <span className="font-medium">Waiting Time:</span>
                            <p>{checkIn.waitingTime}</p>
                          </div>
                        )}
                        {checkIn.roomNumber && (
                          <div>
                            <span className="font-medium">Room:</span>
                            <p>{checkIn.roomNumber}</p>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        {checkIn.status === 'Waiting' && (
                          <Button 
                            className="w-full"
                            onClick={() => handleCallPatient(checkIn)}
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            Call Patient
                          </Button>
                        )}

                        {checkIn.status === 'Called' && (
                          <div className="space-y-2">
                            <Label htmlFor="room">Assign Room</Label>
                            <div className="flex gap-2">
                              <Input
                                id="room"
                                placeholder="e.g., Room 101"
                                defaultValue={checkIn.roomNumber || ''}
                              />
                              <Button 
                                variant="outline"
                                onClick={() => handleUpdateRoom(checkIn, 'Room 101')}
                              >
                                Update
                              </Button>
                            </div>
                          </div>
                        )}

                        {(checkIn.status === 'In-session' || checkIn.status === 'Completed') && (
                          <div className="space-y-2">
                            <Label htmlFor="checkout-notes">Check-out Notes</Label>
                            <Textarea
                              id="checkout-notes"
                              placeholder="Add any notes for check-out..."
                              value={checkOutNotes}
                              onChange={(e) => setCheckOutNotes(e.target.value)}
                              rows={3}
                            />
                            <Button 
                              className="w-full"
                              onClick={() => handleCheckOut(checkIn)}
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Check Out Patient
                            </Button>
                          </div>
                        )}
                      </div>

                      {checkIn.notes && (
                        <div>
                          <span className="font-medium">Current Notes:</span>
                          <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                            {checkIn.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>

                {checkIn.status === 'Waiting' && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleCallPatient(checkIn)}
                  >
                    <Phone className="w-3 h-3 mr-1" />
                    Call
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

export default PatientCheckIn;