import React, { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  TestTube,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Download,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

interface LabResult {
  id: string;
  patientName: string;
  patientAge: number;
  testType: string;
  testDate: string;
  status: 'pending' | 'completed' | 'abnormal' | 'critical';
  results?: {
    parameter: string;
    value: string;
    normalRange: string;
    status: 'normal' | 'high' | 'low' | 'critical';
  }[];
  urgency: 'routine' | 'urgent' | 'stat';
  requestedBy: string;
  comments?: string;
}

interface LabResultsProps {
  results: LabResult[];
  detailed?: boolean;
}

const LabResults: React.FC<LabResultsProps> = ({ results, detailed = false }) => {
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [comment, setComment] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'abnormal': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'abnormal': return <AlertTriangle className="w-4 h-4" />;
      case 'critical': return <AlertTriangle className="w-4 h-4" />;
      default: return <TestTube className="w-4 h-4" />;
    }
  };

  const getParameterIcon = (status: string) => {
    switch (status) {
      case 'high': return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'low': return <TrendingDown className="w-4 h-4 text-blue-500" />;
      case 'critical': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Minus className="w-4 h-4 text-green-500" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'stat': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'urgent': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    }
  };

  if (results.length === 0) {
    return (
      <div className="text-center py-8">
        <TestTube className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No lab results available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {results.map((result) => (
        <Card key={result.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3 flex-1">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-purple-100 text-purple-700">
                    {result.patientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground">
                      {result.patientName}
                    </h4>
                    <Badge variant="outline" className="text-xs">
                      {result.patientAge}y
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getUrgencyColor(result.urgency)}>
                      {result.urgency.toUpperCase()}
                    </Badge>
                    <Badge className={getStatusColor(result.status)}>
                      <div className="flex items-center gap-1">
                        {getStatusIcon(result.status)}
                        {result.status}
                      </div>
                    </Badge>
                  </div>
                  
                  <p className="text-sm font-medium text-foreground mb-1">
                    {result.testType}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {result.testDate}
                    </div>
                    <div>
                      Requested by: {result.requestedBy}
                    </div>
                  </div>
                  
                  {detailed && result.results && (
                    <div className="mt-3 space-y-2">
                      <h5 className="text-sm font-medium">Key Results:</h5>
                      {result.results.slice(0, 3).map((param, index) => (
                        <div key={index} className="flex items-center justify-between bg-muted/50 p-2 rounded">
                          <div className="flex items-center gap-2">
                            {getParameterIcon(param.status)}
                            <span className="text-sm font-medium">{param.parameter}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold">{param.value}</div>
                            <div className="text-xs text-muted-foreground">
                              Normal: {param.normalRange}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <div className="flex gap-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="h-8 px-2"
                        onClick={() => setSelectedResult(result)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Lab Result Details</DialogTitle>
                      </DialogHeader>
                      {selectedResult && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold">Patient Information</h4>
                              <p>{selectedResult.patientName}, {selectedResult.patientAge}y</p>
                            </div>
                            <div>
                              <h4 className="font-semibold">Test Information</h4>
                              <p>{selectedResult.testType}</p>
                              <p className="text-sm text-muted-foreground">{selectedResult.testDate}</p>
                            </div>
                          </div>
                          
                          {selectedResult.results && (
                            <div>
                              <h4 className="font-semibold mb-2">Results</h4>
                              <div className="space-y-2">
                                {selectedResult.results.map((param, index) => (
                                  <div key={index} className="flex items-center justify-between p-3 border rounded">
                                    <div className="flex items-center gap-2">
                                      {getParameterIcon(param.status)}
                                      <span className="font-medium">{param.parameter}</span>
                                    </div>
                                    <div className="text-right">
                                      <div className="font-semibold">{param.value}</div>
                                      <div className="text-sm text-muted-foreground">
                                        Normal: {param.normalRange}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <div>
                            <h4 className="font-semibold mb-2">Add Comment</h4>
                            <Textarea
                              placeholder="Add your clinical interpretation or notes..."
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              className="min-h-[100px]"
                            />
                            <Button className="mt-2">Save Comment</Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                  
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <Download className="w-4 h-4" />
                  </Button>
                  
                  <Button size="sm" variant="outline" className="h-8 px-2">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                </div>
                
                {(result.status === 'abnormal' || result.status === 'critical') && (
                  <Button size="sm" variant="destructive" className="h-8">
                    Review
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

export default LabResults;