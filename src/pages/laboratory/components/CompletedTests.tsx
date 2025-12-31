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
  CheckCircle,
  User,
  Clock,
  AlertTriangle,
  Eye,
  FileText,
  Download,
  Flag,
  TestTube,
  Calendar
} from 'lucide-react';
import { TestResult } from '../types';

interface CompletedTestsProps {
  testResults: TestResult[];
}

const CompletedTests: React.FC<CompletedTestsProps> = ({ testResults }) => {
  const [selectedResult, setSelectedResult] = useState<TestResult | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal': return 'bg-green-100 text-green-800 border-green-200';
      case 'Abnormal': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'Pending': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getParameterStatusColor = (status: string) => {
    switch (status) {
      case 'Normal': return 'text-green-600';
      case 'High': return 'text-red-600';
      case 'Low': return 'text-blue-600';
      case 'Critical': return 'text-red-800 font-bold';
      default: return 'text-gray-600';
    }
  };

  const handleViewReport = (result: TestResult) => {
    console.log('Viewing report for:', result.testType, 'Patient:', result.patientName);
    if (result.reportUrl) {
      alert(`Opening report: ${result.reportUrl}`);
    } else {
      alert('Report not yet generated');
    }
  };

  const handleDownloadReport = (result: TestResult) => {
    console.log('Downloading report for:', result.testType, 'Patient:', result.patientName);
    alert(`Downloading report for ${result.patientName} - ${result.testType}`);
  };

  const handleFlagResult = (result: TestResult) => {
    console.log('Flagging result for review:', result.testType, 'Patient:', result.patientName);
    alert(`Result flagged for physician review: ${result.patientName} - ${result.testType}`);
  };

  if (testResults.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No completed tests</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {testResults.map((result) => (
        <Card key={result.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-foreground truncate">
                    {result.testType}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(result.overallStatus)}`}
                  >
                    {result.overallStatus}
                  </Badge>
                  {result.flagged && (
                    <Badge variant="outline" className="text-xs bg-red-100 text-red-800 border-red-200">
                      <Flag className="w-3 h-3 mr-1" />
                      Flagged
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{result.patientName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TestTube className="w-4 h-4" />
                    <span>{result.testCategory}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Completed: {result.completedDate} at {result.completedTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Tech: {result.technicianName}</span>
                  </div>
                </div>

                {result.comments && (
                  <div className="mt-2 p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Comments: </span>
                    {result.comments}
                  </div>
                )}

                {result.flagged && result.flagReason && (
                  <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                    <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="font-medium">Flag Reason: </span>
                      {result.flagReason}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedResult(result)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Results
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Test Results</DialogTitle>
                      <DialogDescription>
                        {result.testType} for {result.patientName}
                      </DialogDescription>
                    </DialogHeader>
                    {selectedResult && (
                      <div className="space-y-6">
                        {/* Test Information */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Test ID:</span>
                            <p>{selectedResult.id}</p>
                          </div>
                          <div>
                            <span className="font-medium">Overall Status:</span>
                            <Badge className={getStatusColor(selectedResult.overallStatus)}>
                              {selectedResult.overallStatus}
                            </Badge>
                          </div>
                          <div>
                            <span className="font-medium">Patient:</span>
                            <p>{selectedResult.patientName}</p>
                          </div>
                          <div>
                            <span className="font-medium">Test Category:</span>
                            <p>{selectedResult.testCategory}</p>
                          </div>
                          <div>
                            <span className="font-medium">Completed:</span>
                            <p>{selectedResult.completedDate} at {selectedResult.completedTime}</p>
                          </div>
                          <div>
                            <span className="font-medium">Technician:</span>
                            <p>{selectedResult.technicianName}</p>
                          </div>
                          {selectedResult.reviewedBy && (
                            <>
                              <div>
                                <span className="font-medium">Reviewed By:</span>
                                <p>{selectedResult.reviewedBy}</p>
                              </div>
                              <div>
                                <span className="font-medium">Review Date:</span>
                                <p>{selectedResult.reviewDate}</p>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Test Results Table */}
                        <div>
                          <h3 className="font-medium mb-3">Test Parameters</h3>
                          <div className="border rounded-lg overflow-hidden">
                            <table className="w-full">
                              <thead className="bg-muted">
                                <tr>
                                  <th className="text-left p-3 font-medium">Parameter</th>
                                  <th className="text-left p-3 font-medium">Value</th>
                                  <th className="text-left p-3 font-medium">Unit</th>
                                  <th className="text-left p-3 font-medium">Reference Range</th>
                                  <th className="text-left p-3 font-medium">Status</th>
                                  <th className="text-left p-3 font-medium">Flag</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedResult.results.map((param, index) => (
                                  <tr key={index} className="border-t">
                                    <td className="p-3 font-medium">{param.parameter}</td>
                                    <td className="p-3">{param.value}</td>
                                    <td className="p-3">{param.unit}</td>
                                    <td className="p-3 text-sm text-muted-foreground">{param.referenceRange}</td>
                                    <td className={`p-3 font-medium ${getParameterStatusColor(param.status)}`}>
                                      {param.status}
                                    </td>
                                    <td className="p-3">
                                      {param.flag && (
                                        <Badge variant="outline" className="text-xs">
                                          {param.flag}
                                        </Badge>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Comments */}
                        {selectedResult.comments && (
                          <div>
                            <span className="font-medium">Comments:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-3 bg-muted rounded">
                              {selectedResult.comments}
                            </p>
                          </div>
                        )}

                        {/* Flag Information */}
                        {selectedResult.flagged && (
                          <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 rounded">
                            <div className="flex items-center gap-2 text-red-800 dark:text-red-200 mb-2">
                              <Flag className="w-4 h-4" />
                              <span className="font-medium">Flagged for Review</span>
                            </div>
                            {selectedResult.flagReason && (
                              <p className="text-sm text-red-700 dark:text-red-300">
                                Reason: {selectedResult.flagReason}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2 pt-4 border-t">
                          <Button onClick={() => handleViewReport(selectedResult)}>
                            <FileText className="w-4 h-4 mr-2" />
                            View Report
                          </Button>
                          <Button variant="outline" onClick={() => handleDownloadReport(selectedResult)}>
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                          {!selectedResult.flagged && (
                            <Button variant="outline" onClick={() => handleFlagResult(selectedResult)}>
                              <Flag className="w-4 h-4 mr-2" />
                              Flag for Review
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>

                {result.reportGenerated ? (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleViewReport(result)}
                  >
                    <FileText className="w-3 h-3 mr-1" />
                    Report
                  </Button>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled
                  >
                    <FileText className="w-3 h-3 mr-1" />
                    Pending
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

export default CompletedTests;