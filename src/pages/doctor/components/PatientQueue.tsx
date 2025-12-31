import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  AlertTriangle,
  Heart,
  Activity,
  User,
  ArrowUp,
  ArrowDown,
  Play,
  Pause,
  Phone,
  Stethoscope,
  FileText
} from 'lucide-react';

interface QueuePatient {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  waitingTime: string;
  priority: 'normal' | 'urgent' | 'emergency';
  visitReason: string;
  queueNumber: number;
  estimatedTime: string;
  vitalSigns?: {
    temperature?: string;
    bloodPressure?: string;
    heartRate?: string;
  };
}

interface PatientQueueProps {
  queue: QueuePatient[];
  detailed?: boolean;
}

const PatientQueue: React.FC<PatientQueueProps> = ({ queue, detailed = false }) => {
  const [queueOrder, setQueueOrder] = useState<QueuePatient[]>(queue);
  const [calledPatients, setCalledPatients] = useState<Set<string>>(new Set());
  const [selectedPatient, setSelectedPatient] = useState<QueuePatient | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 border-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300 border-orange-200';
      default: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border-green-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'emergency': return <AlertTriangle className="w-4 h-4" />;
      case 'urgent': return <Activity className="w-4 h-4" />;
      default: return <Heart className="w-4 h-4" />;
    }
  };

  const handleCallPatient = (patientId: string) => {
    setCalledPatients(prev => new Set([...prev, patientId]));
    console.log(`Called patient ${patientId}`);
    // Here you would typically send a notification or announcement
  };

  const handleMoveUp = (patientId: string) => {
    const currentIndex = queueOrder.findIndex(p => p.id === patientId);
    if (currentIndex > 0) {
      const newOrder = [...queueOrder];
      [newOrder[currentIndex], newOrder[currentIndex - 1]] = [newOrder[currentIndex - 1], newOrder[currentIndex]];
      setQueueOrder(newOrder);
    }
  };

  const handleMoveDown = (patientId: string) => {
    const currentIndex = queueOrder.findIndex(p => p.id === patientId);
    if (currentIndex < queueOrder.length - 1) {
      const newOrder = [...queueOrder];
      [newOrder[currentIndex], newOrder[currentIndex + 1]] = [newOrder[currentIndex + 1], newOrder[currentIndex]];
      setQueueOrder(newOrder);
    }
  };

  const handleViewPatient = (patient: QueuePatient) => {
    setSelectedPatient(patient);
  };

  const sortedQueue = [...queueOrder].sort((a, b) => {
    const priorityOrder = { emergency: 3, urgent: 2, normal: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  if (sortedQueue.length === 0) {
    return (
      <div className="text-center py-8">
        <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No patients in queue</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {sortedQueue.map((patient, index) => {
          const isCalled = calledPatients.has(patient.id);
          return (
            <Card 
              key={patient.id} 
              className={`hover:shadow-md transition-all cursor-pointer ${
                isCalled ? 'border-blue-200 bg-blue-50/50 dark:bg-blue-950/20' :
                patient.priority === 'emergency' ? 'border-red-200 bg-red-50/50 dark:bg-red-950/20' :
                patient.priority === 'urgent' ? 'border-orange-200 bg-orange-50/50 dark:bg-orange-950/20' :
                'hover:bg-accent/50'
              }`}
              onClick={() => handleViewPatient(patient)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className={`${getPriorityColor(patient.priority)} font-semibold`}>
                          {patient.queueNumber}
                        </AvatarFallback>
                      </Avatar>
                      {patient.priority !== 'normal' && (
                        <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center ${
                          patient.priority === 'emergency' ? 'bg-red-500' : 'bg-orange-500'
                        }`}>
                          {getPriorityIcon(patient.priority)}
                        </div>
                      )}
                      {isCalled && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                          <Phone className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">
                          {patient.patientName}
                        </h4>
                        <Badge variant="outline" className="text-xs">
                          {patient.patientAge}y, {patient.patientGender}
                        </Badge>
                        <Badge className={getPriorityColor(patient.priority)}>
                          <div className="flex items-center gap-1">
                            {getPriorityIcon(patient.priority)}
                            {patient.priority}
                          </div>
                        </Badge>
                        {isCalled && (
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                            Called
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-1">
                        {patient.visitReason}
                      </p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Waiting: {patient.waitingTime}
                        </div>
                        <div>
                          Est. time: {patient.estimatedTime}
                        </div>
                      </div>
                      
                      {detailed && patient.vitalSigns && (
                        <div className="mt-2 flex gap-4 text-xs">
                          {patient.vitalSigns.temperature && (
                            <span className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">
                              Temp: {patient.vitalSigns.temperature}
                            </span>
                          )}
                          {patient.vitalSigns.bloodPressure && (
                            <span className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded">
                              BP: {patient.vitalSigns.bloodPressure}
                            </span>
                          )}
                          {patient.vitalSigns.heartRate && (
                            <span className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded">
                              HR: {patient.vitalSigns.heartRate}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-1" onClick={(e) => e.stopPropagation()}>
                    {detailed && (
                      <div className="flex gap-1 mb-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 w-7 p-0"
                          onClick={() => handleMoveUp(patient.id)}
                          disabled={index === 0}
                          title="Move up in queue"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 w-7 p-0"
                          onClick={() => handleMoveDown(patient.id)}
                          disabled={index === sortedQueue.length - 1}
                          title="Move down in queue"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                    
                    <Button 
                      size="sm" 
                      className={`h-8 ${
                        isCalled ? 'bg-blue-600 hover:bg-blue-700' :
                        patient.priority === 'emergency' ? 'bg-red-600 hover:bg-red-700' :
                        patient.priority === 'urgent' ? 'bg-orange-600 hover:bg-orange-700' :
                        ''
                      }`}
                      onClick={() => handleCallPatient(patient.id)}
                      disabled={isCalled}
                    >
                      {isCalled ? (
                        <>
                          <Phone className="w-3 h-3 mr-1" />
                          Called
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 mr-1" />
                          Call
                        </>
                      )}
                    </Button>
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
            <DialogTitle>Patient Queue Details</DialogTitle>
            <DialogDescription>
              Detailed information about the patient in queue
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className={`${getPriorityColor(selectedPatient.priority)} text-lg font-bold`}>
                      {selectedPatient.queueNumber}
                    </AvatarFallback>
                  </Avatar>
                  {selectedPatient.priority !== 'normal' && (
                    <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                      selectedPatient.priority === 'emergency' ? 'bg-red-500' : 'bg-orange-500'
                    }`}>
                      {getPriorityIcon(selectedPatient.priority)}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{selectedPatient.patientName}</h3>
                  <p className="text-muted-foreground">
                    {selectedPatient.patientAge} years old, {selectedPatient.patientGender}
                  </p>
                  <Badge className={getPriorityColor(selectedPatient.priority)}>
                    {selectedPatient.priority} priority
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Queue Position:</strong>
                  <p>#{selectedPatient.queueNumber}</p>
                </div>
                <div>
                  <strong>Waiting Time:</strong>
                  <p>{selectedPatient.waitingTime}</p>
                </div>
                <div>
                  <strong>Estimated Time:</strong>
                  <p>{selectedPatient.estimatedTime}</p>
                </div>
                <div>
                  <strong>Visit Reason:</strong>
                  <p>{selectedPatient.visitReason}</p>
                </div>
              </div>

              {selectedPatient.vitalSigns && (
                <div>
                  <h4 className="font-semibold mb-2">Vital Signs</h4>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    {selectedPatient.vitalSigns.temperature && (
                      <div className="bg-blue-50 dark:bg-blue-950 p-2 rounded">
                        <strong>Temperature:</strong>
                        <p>{selectedPatient.vitalSigns.temperature}</p>
                      </div>
                    )}
                    {selectedPatient.vitalSigns.bloodPressure && (
                      <div className="bg-green-50 dark:bg-green-950 p-2 rounded">
                        <strong>Blood Pressure:</strong>
                        <p>{selectedPatient.vitalSigns.bloodPressure}</p>
                      </div>
                    )}
                    {selectedPatient.vitalSigns.heartRate && (
                      <div className="bg-red-50 dark:bg-red-950 p-2 rounded">
                        <strong>Heart Rate:</strong>
                        <p>{selectedPatient.vitalSigns.heartRate}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t">
                <h4 className="font-semibold mb-2">Quick Actions</h4>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    onClick={() => handleCallPatient(selectedPatient.id)}
                    disabled={calledPatients.has(selectedPatient.id)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    {calledPatients.has(selectedPatient.id) ? 'Called' : 'Call Patient'}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Stethoscope className="w-4 h-4 mr-2" />
                    Start Consultation
                  </Button>
                  <Button size="sm" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    View History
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

export default PatientQueue;