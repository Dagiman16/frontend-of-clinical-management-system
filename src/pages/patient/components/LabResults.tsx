import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Activity,
  Calendar,
  User,
  Download,
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle,
  FileText,
  Eye
} from 'lucide-react';

interface LabResult {
  id: string;
  testName: string;
  category: string;
  date: string;
  doctor: string;
  department: string;
  status: 'completed' | 'pending' | 'in_progress';
  results?: Array<{
    parameter: string;
    value: string;
    unit: string;
    referenceRange: string;
    status: 'normal' | 'high' | 'low' | 'critical';
  }>;
  summary?: string;
  notes?: string;
  attachments?: string[];
}

interface LabResultsProps {
  results?: LabResult[];
}

function LabResults({ results: propResults }: LabResultsProps) {
  const [results] = useState<LabResult[]>(propResults || [
    {
      id: '1',
      testName: 'Comprehensive Metabolic Panel',
      category: 'Blood Chemistry',
      date: '2024-12-18',
      doctor: 'Dr. Michael Chen',
      department: 'Laboratory',
      status: 'completed',
      summary: 'All values within normal limits. Cholesterol levels have improved since last test.',
      results: [
        { parameter: 'Glucose', value: '95', unit: 'mg/dL', referenceRange: '70-100', status: 'normal' },
        { parameter: 'Total Cholesterol', value: '180', unit: 'mg/dL', referenceRange: '<200', status: 'normal' },
        { parameter: 'HDL Cholesterol', value: '55', unit: 'mg/dL', referenceRange: '>40', status: 'normal' },
        { parameter: 'LDL Cholesterol', value: '110', unit: 'mg/dL', referenceRange: '<130', status: 'normal' },
        { parameter: 'Triglycerides', value: '120', unit: 'mg/dL', referenceRange: '<150', status: 'normal' },
        { parameter: 'Creatinine', value: '1.0', unit: 'mg/dL', referenceRange: '0.7-1.3', status: 'normal' },
        { parameter: 'BUN', value: '15', unit: 'mg/dL', referenceRange: '7-20', status: 'normal' }
      ],
      attachments: ['CMP_Results_Dec18_2024.pdf']
    },
    {
      id: '2',
      testName: 'Complete Blood Count',
      category: 'Hematology',
      date: '2024-12-15',
      doctor: 'Dr. Sarah Johnson',
      department: 'Laboratory',
      status: 'completed',
      summary: 'Blood count values are within normal range. No signs of anemia or infection.',
      results: [
        { parameter: 'White Blood Cells', value: '7.2', unit: 'K/uL', referenceRange: '4.0-11.0', status: 'normal' },
        { parameter: 'Red Blood Cells', value: '4.5', unit: 'M/uL', referenceRange: '4.2-5.4', status: 'normal' },
        { parameter: 'Hemoglobin', value: '14.2', unit: 'g/dL', referenceRange: '12.0-16.0', status: 'normal' },
        { parameter: 'Hematocrit', value: '42', unit: '%', referenceRange: '36-46', status: 'normal' },
        { parameter: 'Platelets', value: '280', unit: 'K/uL', referenceRange: '150-450', status: 'normal' }
      ],
      attachments: ['CBC_Results_Dec15_2024.pdf']
    },
    {
      id: '3',
      testName: 'Thyroid Function Panel',
      category: 'Endocrinology',
      date: '2024-12-10',
      doctor: 'Dr. Emily Davis',
      department: 'Laboratory',
      status: 'completed',
      summary: 'Thyroid function is normal. TSH levels are within optimal range.',
      results: [
        { parameter: 'TSH', value: '2.1', unit: 'mIU/L', referenceRange: '0.4-4.0', status: 'normal' },
        { parameter: 'Free T4', value: '1.3', unit: 'ng/dL', referenceRange: '0.8-1.8', status: 'normal' },
        { parameter: 'Free T3', value: '3.2', unit: 'pg/mL', referenceRange: '2.3-4.2', status: 'normal' }
      ],
      attachments: ['Thyroid_Panel_Dec10_2024.pdf']
    },
    {
      id: '4',
      testName: 'Vitamin D Level',
      category: 'Nutritional',
      date: '2024-11-28',
      doctor: 'Dr. Emily Davis',
      department: 'Laboratory',
      status: 'completed',
      summary: 'Vitamin D level is slightly low. Recommend continuing supplementation.',
      results: [
        { parameter: 'Vitamin D, 25-OH', value: '28', unit: 'ng/mL', referenceRange: '30-100', status: 'low' }
      ],
      notes: 'Patient should continue Vitamin D3 supplementation and recheck in 3 months.',
      attachments: ['VitaminD_Results_Nov28_2024.pdf']
    },
    {
      id: '5',
      testName: 'Cardiac Enzymes',
      category: 'Cardiology',
      date: '2024-11-20',
      doctor: 'Dr. Sarah Johnson',
      department: 'Laboratory',
      status: 'completed',
      summary: 'Cardiac enzymes are normal. No evidence of heart muscle damage.',
      results: [
        { parameter: 'Troponin I', value: '<0.04', unit: 'ng/mL', referenceRange: '<0.04', status: 'normal' },
        { parameter: 'CK-MB', value: '2.1', unit: 'ng/mL', referenceRange: '0.0-6.3', status: 'normal' },
        { parameter: 'Total CK', value: '95', unit: 'U/L', referenceRange: '30-200', status: 'normal' }
      ],
      attachments: ['Cardiac_Enzymes_Nov20_2024.pdf']
    },
    {
      id: '6',
      testName: 'Urinalysis',
      category: 'Urology',
      date: '2024-12-22',
      doctor: 'Dr. Michael Chen',
      department: 'Laboratory',
      status: 'pending',
      summary: 'Results pending. Expected within 24 hours.'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <AlertTriangle className="w-4 h-4" />;
      case 'in_progress':
        return <Activity className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getParameterStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600';
      case 'high':
        return 'text-red-600';
      case 'low':
        return 'text-orange-600';
      case 'critical':
        return 'text-red-800 font-bold';
      default:
        return 'text-gray-600';
    }
  };

  const getParameterStatusIcon = (status: string) => {
    switch (status) {
      case 'normal':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'high':
        return <TrendingUp className="w-4 h-4 text-red-600" />;
      case 'low':
        return <TrendingDown className="w-4 h-4 text-orange-600" />;
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-800" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredResults = results.filter(result => {
    const matchesSearch = result.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         result.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || result.category.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(results.map(r => r.category)));
  const completedResults = results.filter(r => r.status === 'completed');
  const pendingResults = results.filter(r => r.status === 'pending');
  const abnormalResults = completedResults.filter(r => 
    r.results?.some(param => param.status !== 'normal')
  );

  return (
    <div className="space-y-6">
      {/* Pending Results Alert */}
      {pendingResults.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-800">Pending Results</p>
                <p className="text-sm text-yellow-700">
                  {pendingResults.length} test result(s) are still pending
                </p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">
                View Pending
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search lab results..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All
          </Button>
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Lab Results List */}
      <div className="space-y-4">
        {filteredResults.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No lab results found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedCategory !== 'all' 
                  ? "No lab results match your search criteria."
                  : "Your lab results will appear here when tests are completed."
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredResults.map((result) => (
            <Card key={result.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <Activity className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold">{result.testName}</h3>
                        <Badge className={getStatusColor(result.status)}>
                          {getStatusIcon(result.status)}
                          <span className="ml-1 capitalize">{result.status.replace('_', ' ')}</span>
                        </Badge>
                        <Badge variant="outline">{result.category}</Badge>
                      </div>
                      
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{result.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{result.doctor} • {result.department}</span>
                        </div>
                      </div>
                      
                      {result.summary && (
                        <p className="text-sm text-muted-foreground max-w-2xl">
                          {result.summary}
                        </p>
                      )}
                      
                      {result.results && result.results.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {result.results.slice(0, 3).map((param, idx) => (
                            <div key={idx} className="flex items-center gap-1 text-xs">
                              {getParameterStatusIcon(param.status)}
                              <span className={getParameterStatusColor(param.status)}>
                                {param.parameter}: {param.value} {param.unit}
                              </span>
                            </div>
                          ))}
                          {result.results.length > 3 && (
                            <span className="text-xs text-muted-foreground">
                              +{result.results.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {result.status === 'completed' && (
                      <>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedResult(result)}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Results
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Activity className="w-5 h-5" />
                                {result.testName}
                              </DialogTitle>
                              <DialogDescription>
                                {result.date} • {result.doctor} • {result.department}
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="space-y-6 py-4">
                              {result.summary && (
                                <div>
                                  <h4 className="font-semibold mb-2">Summary</h4>
                                  <p className="text-sm text-muted-foreground">{result.summary}</p>
                                </div>
                              )}
                              
                              {result.results && result.results.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-3">Test Results</h4>
                                  <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                      <thead>
                                        <tr className="border-b">
                                          <th className="text-left py-2">Parameter</th>
                                          <th className="text-left py-2">Value</th>
                                          <th className="text-left py-2">Reference Range</th>
                                          <th className="text-left py-2">Status</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {result.results.map((param, idx) => (
                                          <tr key={idx} className="border-b">
                                            <td className="py-2 font-medium">{param.parameter}</td>
                                            <td className="py-2">{param.value} {param.unit}</td>
                                            <td className="py-2 text-muted-foreground">{param.referenceRange}</td>
                                            <td className="py-2">
                                              <div className="flex items-center gap-1">
                                                {getParameterStatusIcon(param.status)}
                                                <span className={getParameterStatusColor(param.status)}>
                                                  {param.status.charAt(0).toUpperCase() + param.status.slice(1)}
                                                </span>
                                              </div>
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              )}
                              
                              {result.notes && (
                                <div>
                                  <h4 className="font-semibold mb-2">Notes</h4>
                                  <p className="text-sm text-muted-foreground">{result.notes}</p>
                                </div>
                              )}
                              
                              {result.attachments && result.attachments.length > 0 && (
                                <div>
                                  <h4 className="font-semibold mb-2">Attachments</h4>
                                  <div className="space-y-2">
                                    {result.attachments.map((attachment, idx) => (
                                      <div key={idx} className="flex items-center justify-between p-2 border rounded">
                                        <span className="text-sm">{attachment}</span>
                                        <Button variant="outline" size="sm">
                                          <Download className="w-4 h-4" />
                                        </Button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Summary Card */}
      <Card className="bg-purple-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Activity className="w-5 h-5" />
            Lab Results Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-purple-600">{completedResults.length}</p>
              <p className="text-sm text-purple-700">Completed</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">{pendingResults.length}</p>
              <p className="text-sm text-purple-700">Pending</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">{abnormalResults.length}</p>
              <p className="text-sm text-purple-700">Abnormal</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">{results.length}</p>
              <p className="text-sm text-purple-700">Total Tests</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default LabResults;