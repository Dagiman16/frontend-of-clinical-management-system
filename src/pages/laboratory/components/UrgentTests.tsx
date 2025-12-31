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
  AlertTriangle,
  User,
  Clock,
  Zap,
  Play,
  Eye,
  TestTube,
  Stethoscope,
  Timer,
  Phone
} from 'lucide-react';
import { TestRequest } from '../types';

interface UrgentTestsProps {
  testRequests: TestRequest[];
}

const UrgentTests: React.FC<UrgentTestsProps> = ({ testRequests }) => {
  const [selectedTest, setSelectedTest] = useState<TestRequest | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'STAT': return 'bg-red-100 text-red-800 border-red-200';
      case 'Urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'STAT': return <Zap className="w-4 h-4 text-red-600" />;
      case 'Urgent': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleStartUrgentTest = (test: TestRequest) => {
    console.log('Starting urgent test:', test.testType, 'for patient:', test.patientName);
    alert(`URGENT: Starting ${test.testType} for ${test.patientName}. Moving to high priority queue.`);
  };

  const handleNotifyDoctor = (test: TestRequest) => {
    console.log('Notifying doctor about urgent test:', test.doctorName);
    alert(`Notification sent to ${test.doctorName} about urgent test status for ${test.patientName}`);
  };

  const handleCallPatient = (test: TestRequest) => {
    console.log('Calling patient for urgent test:', test.patientPhone);
    alert(`Calling patient ${test.patientName} at ${test.patientPhone} for urgent test preparation`);
  };

  if (testRequests.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No urgent tests</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {testRequests.map((test) => (
        <Card key={test.id} className={`hover:shadow-md transition-shadow ${test.priority === 'STAT' ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-orange-500'}`}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  {getPriorityIcon(test.priority)}
                  <h4 className="font-medium text-foreground truncate">
                    {test.testType}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getPriorityColor(test.priority)}`}
                  >
                    {test.priority}
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(test.status)}`}
                  >
                    {test.status}
                  </Badge>
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span className="font-medium text-foreground">{test.patientName}</span>
                    <span>({test.patientAge}y, {test.patientGender})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    <span>{test.doctorName} - {test.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Requested: {test.requestDate} at {test.requestTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TestTube className="w-4 h-4" />
                    <span>{test.specimenType} - {test.specimenCollected ? 'Collected' : 'Collection Pending'}</span>
                  </div>
                  {test.estimatedTime && (
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4" />
                      <span>Est. time: {test.estimatedTime}</span>
                    </div>
                  )}
                </div>

                {test.clinicalInfo && (
                  <div className={`mt-2 p-2 rounded text-sm ${test.priority === 'STAT' ? 'bg-red-50 dark:bg-red-950 border border-red-200' : 'bg-orange-50 dark:bg-orange-950 border border-orange-200'}`}>
                    <span className="font-medium">Clinical Info: </span>
                    {test.clinicalInfo}
                  </div>
                )}

                {test.instructions && (
                  <div className="mt-2 p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Instructions: </span>
                    {test.instructions}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedTest(test)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        {selectedTest && getPriorityIcon(selectedTest.priority)}
                        Urgent Test Details
                      </DialogTitle>
                      <DialogDescription>
                        {test.testType} for {test.patientName}
                      </DialogDescription>
                    </DialogHeader>
                    {selectedTest && (
                      <div className="space-y-4">
                        <div className={`p-3 rounded-lg ${selectedTest.priority === 'STAT' ? 'bg-red-50 dark:bg-red-950 border border-red-200' : 'bg-orange-50 dark:bg-orange-950 border border-orange-200'}`}>
                          <div className="flex items-center gap-2 mb-2">
                            {getPriorityIcon(selectedTest.priority)}
                            <span className="font-medium">
                              {selectedTest.priority} Priority Test
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {selectedTest.priority === 'STAT' 
                              ? 'This is a STAT test requiring immediate processing'
                              : 'This is an urgent test requiring priority processing'
                            }
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Test ID:</span>
                            <p>{selectedTest.id}</p>
                          </div>
                          <div>
                            <span className="font-medium">Status:</span>
                            <Badge className={getStatusColor(selectedTest.status)}>
                              {selectedTest.status}
                            </Badge>
                          </div>
                          <div>
                            <span className="font-medium">Patient:</span>
                            <p>{selectedTest.patientName}</p>
                          </div>
                          <div>
                            <span className="font-medium">Age/Gender:</span>
                            <p>{selectedTest.patientAge} years, {selectedTest.patientGender}</p>
                          </div>
                          <div>
                            <span className="font-medium">Phone:</span>
                            <p>{selectedTest.patientPhone}</p>
                          </div>
                          <div>
                            <span className="font-medium">Doctor:</span>
                            <p>{selectedTest.doctorName}</p>
                          </div>
                          <div>
                            <span className="font-medium">Department:</span>
                            <p>{selectedTest.department}</p>
                          </div>
                          <div>
                            <span className="font-medium">Test Category:</span>
                            <p>{selectedTest.testCategory}</p>
                          </div>
                          <div>
                            <span className="font-medium">Specimen:</span>
                            <p>{selectedTest.specimenType}</p>
                          </div>
                          <div>
                            <span className="font-medium">Collection Status:</span>
                            <p>{selectedTest.specimenCollected ? 'Collected' : 'Pending Collection'}</p>
                          </div>
                          <div>
                            <span className="font-medium">Estimated Time:</span>
                            <p>{selectedTest.estimatedTime}</p>
                          </div>
                          <div>
                            <span className="font-medium">Request Time:</span>
                            <p>{selectedTest.requestDate} at {selectedTest.requestTime}</p>
                          </div>
                        </div>

                        {selectedTest.clinicalInfo && (
                          <div>
                            <span className="font-medium">Clinical Information:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                              {selectedTest.clinicalInfo}
                            </p>
                          </div>
                        )}

                        {selectedTest.instructions && (
                          <div>
                            <span className="font-medium">Special Instructions:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                              {selectedTest.instructions}
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-4 border-t">
                          <Button 
                            onClick={() => handleStartUrgentTest(selectedTest)}
                            className={selectedTest.priority === 'STAT' ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'}
                          >
                            <Play className="w-4 h-4 mr-2" />
                            Start {selectedTest.priority} Test
                          </Button>
                          <Button variant="outline" onClick={() => handleNotifyDoctor(selectedTest)}>
                            <Stethoscope className="w-4 h-4 mr-2" />
                            Notify Doctor
                          </Button>
                          <Button variant="outline" onClick={() => handleCallPatient(selectedTest)}>
                            <Phone className="w-4 h-4 mr-2" />
                            Call Patient
                          </Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>

                <Button 
                  variant={test.priority === 'STAT' ? 'destructive' : 'default'}
                  size="sm"
                  onClick={() => handleStartUrgentTest(test)}
                >
                  <Play className="w-3 h-3 mr-1" />
                  {test.priority === 'STAT' ? 'STAT' : 'Start'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default UrgentTests;