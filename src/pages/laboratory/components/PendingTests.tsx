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
  TestTube,
  User,
  Clock,
  AlertCircle,
  Play,
  Eye,
  Calendar,
  Stethoscope,
  FileText,
  Timer
} from 'lucide-react';
import { TestRequest } from '../types';

interface PendingTestsProps {
  testRequests: TestRequest[];
}

const PendingTests: React.FC<PendingTestsProps> = ({ testRequests }) => {
  const [selectedTest, setSelectedTest] = useState<TestRequest | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'STAT': return 'bg-red-100 text-red-800 border-red-200';
      case 'Urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Normal': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Routine': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Blood Test': return 'text-red-600';
      case 'Urine Test': return 'text-yellow-600';
      case 'Chemistry': return 'text-blue-600';
      case 'Microbiology': return 'text-green-600';
      case 'Pathology': return 'text-purple-600';
      case 'Imaging': return 'text-indigo-600';
      default: return 'text-gray-600';
    }
  };

  const handleStartTest = (test: TestRequest) => {
    console.log('Starting test:', test.testType, 'for patient:', test.patientName);
    alert(`Starting ${test.testType} for ${test.patientName}. Test moved to In Progress.`);
  };

  const handleCollectSpecimen = (test: TestRequest) => {
    console.log('Collecting specimen for:', test.testType, 'Patient:', test.patientName);
    alert(`Specimen collection initiated for ${test.patientName} - ${test.testType}`);
  };

  if (testRequests.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <TestTube className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No pending tests</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {testRequests.map((test) => (
        <Card key={test.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-foreground truncate">
                    {test.testType}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getPriorityColor(test.priority)}`}
                  >
                    {test.priority}
                  </Badge>
                  {!test.specimenCollected && (
                    <Badge variant="outline" className="text-xs bg-yellow-100 text-yellow-800 border-yellow-200">
                      Collection Needed
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{test.patientName} ({test.patientAge}y, {test.patientGender})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    <span>{test.doctorName} - {test.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TestTube className={`w-4 h-4 ${getCategoryColor(test.testCategory)}`} />
                    <span>{test.testCategory} - {test.specimenType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Requested: {test.requestDate} at {test.requestTime}</span>
                  </div>
                  {test.estimatedTime && (
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4" />
                      <span>Est. time: {test.estimatedTime}</span>
                    </div>
                  )}
                </div>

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
                      <DialogTitle>Test Request Details</DialogTitle>
                      <DialogDescription>
                        {test.testType} for {test.patientName}
                      </DialogDescription>
                    </DialogHeader>
                    {selectedTest && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Test ID:</span>
                            <p>{selectedTest.id}</p>
                          </div>
                          <div>
                            <span className="font-medium">Priority:</span>
                            <Badge className={getPriorityColor(selectedTest.priority)}>
                              {selectedTest.priority}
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
                            <span className="font-medium">Specimen Type:</span>
                            <p>{selectedTest.specimenType}</p>
                          </div>
                          <div>
                            <span className="font-medium">Collection Status:</span>
                            <p>{selectedTest.specimenCollected ? 'Collected' : 'Pending Collection'}</p>
                          </div>
                          {selectedTest.collectionDate && (
                            <>
                              <div>
                                <span className="font-medium">Collection Date:</span>
                                <p>{selectedTest.collectionDate}</p>
                              </div>
                              <div>
                                <span className="font-medium">Collection Time:</span>
                                <p>{selectedTest.collectionTime}</p>
                              </div>
                            </>
                          )}
                          <div>
                            <span className="font-medium">Estimated Time:</span>
                            <p>{selectedTest.estimatedTime}</p>
                          </div>
                        </div>

                        {selectedTest.instructions && (
                          <div>
                            <span className="font-medium">Special Instructions:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                              {selectedTest.instructions}
                            </p>
                          </div>
                        )}

                        {selectedTest.clinicalInfo && (
                          <div>
                            <span className="font-medium">Clinical Information:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-2 bg-muted rounded">
                              {selectedTest.clinicalInfo}
                            </p>
                          </div>
                        )}

                        <div className="flex gap-2 pt-4 border-t">
                          {!selectedTest.specimenCollected ? (
                            <Button onClick={() => handleCollectSpecimen(selectedTest)}>
                              <TestTube className="w-4 h-4 mr-2" />
                              Collect Specimen
                            </Button>
                          ) : (
                            <Button onClick={() => handleStartTest(selectedTest)}>
                              <Play className="w-4 h-4 mr-2" />
                              Start Test
                            </Button>
                          )}
                          <Button variant="outline">
                            <FileText className="w-4 h-4 mr-2" />
                            Print Label
                          </Button>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>

                {!test.specimenCollected ? (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleCollectSpecimen(test)}
                  >
                    <TestTube className="w-3 h-3 mr-1" />
                    Collect
                  </Button>
                ) : (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleStartTest(test)}
                  >
                    <Play className="w-3 h-3 mr-1" />
                    Start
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

export default PendingTests;