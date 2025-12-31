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
  Pill,
  Calendar,
  User,
  Download,
  Search,
  Clock,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Phone,
  Info
} from 'lucide-react';

interface Prescription {
  id: string;
  medication: string;
  genericName?: string;
  dosage: string;
  frequency: string;
  quantity: string;
  refillsRemaining: number;
  prescribedDate: string;
  expiryDate: string;
  doctor: string;
  department: string;
  status: 'active' | 'expired' | 'completed' | 'discontinued';
  instructions: string;
  sideEffects?: string[];
  warnings?: string[];
  refillHistory?: Array<{
    date: string;
    quantity: string;
    pharmacy: string;
  }>;
}

interface MyPrescriptionsProps {
  prescriptions?: Prescription[];
}

function MyPrescriptions({ prescriptions: propPrescriptions }: MyPrescriptionsProps) {
  const [prescriptions] = useState<Prescription[]>(propPrescriptions || [
    {
      id: '1',
      medication: 'Lisinopril',
      genericName: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      quantity: '30 tablets',
      refillsRemaining: 3,
      prescribedDate: '2024-10-08',
      expiryDate: '2025-10-08',
      doctor: 'Dr. Sarah Johnson',
      department: 'Cardiology',
      status: 'active',
      instructions: 'Take one tablet by mouth once daily in the morning. May be taken with or without food.',
      sideEffects: ['Dizziness', 'Dry cough', 'Headache', 'Fatigue'],
      warnings: ['Do not stop taking suddenly', 'Monitor blood pressure regularly', 'Avoid potassium supplements'],
      refillHistory: [
        { date: '2024-12-01', quantity: '30 tablets', pharmacy: 'WU Medical Center Pharmacy' },
        { date: '2024-11-01', quantity: '30 tablets', pharmacy: 'WU Medical Center Pharmacy' }
      ]
    },
    {
      id: '2',
      medication: 'Metformin',
      genericName: 'Metformin HCl',
      dosage: '500mg',
      frequency: 'Twice daily',
      quantity: '60 tablets',
      refillsRemaining: 2,
      prescribedDate: '2024-11-15',
      expiryDate: '2025-11-15',
      doctor: 'Dr. Emily Davis',
      department: 'Endocrinology',
      status: 'active',
      instructions: 'Take one tablet by mouth twice daily with meals to reduce stomach upset.',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Metallic taste'],
      warnings: ['Take with food', 'Monitor blood sugar levels', 'Stay hydrated'],
      refillHistory: [
        { date: '2024-12-15', quantity: '60 tablets', pharmacy: 'WU Medical Center Pharmacy' }
      ]
    },
    {
      id: '3',
      medication: 'Vitamin D3',
      genericName: 'Cholecalciferol',
      dosage: '1000 IU',
      frequency: 'Once daily',
      quantity: '90 capsules',
      refillsRemaining: 5,
      prescribedDate: '2024-11-15',
      expiryDate: '2025-11-15',
      doctor: 'Dr. Emily Davis',
      department: 'General Medicine',
      status: 'active',
      instructions: 'Take one capsule daily with food for better absorption.',
      sideEffects: ['Rare: nausea if taken on empty stomach'],
      warnings: ['Take with food for optimal absorption']
    },
    {
      id: '4',
      medication: 'Amoxicillin',
      genericName: 'Amoxicillin',
      dosage: '500mg',
      frequency: 'Three times daily',
      quantity: '21 capsules',
      refillsRemaining: 0,
      prescribedDate: '2024-09-15',
      expiryDate: '2024-09-22',
      doctor: 'Dr. Michael Chen',
      department: 'General Medicine',
      status: 'completed',
      instructions: 'Take one capsule three times daily for 7 days. Complete the full course even if feeling better.',
      sideEffects: ['Nausea', 'Diarrhea', 'Rash'],
      warnings: ['Complete full course', 'Take with food if stomach upset occurs']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'expired':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'completed':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'discontinued':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />;
      case 'expired':
        return <AlertTriangle className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'discontinued':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.medication.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || prescription.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const activePrescriptions = prescriptions.filter(p => p.status === 'active');
  const expiringSoon = activePrescriptions.filter(p => getDaysUntilExpiry(p.expiryDate) <= 30);
  const needingRefill = activePrescriptions.filter(p => p.refillsRemaining <= 1);

  return (
    <div className="space-y-6">
      {/* Alerts */}
      {(expiringSoon.length > 0 || needingRefill.length > 0) && (
        <div className="space-y-3">
          {expiringSoon.length > 0 && (
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-semibold text-orange-800">Prescriptions Expiring Soon</p>
                    <p className="text-sm text-orange-700">
                      {expiringSoon.length} prescription(s) will expire within 30 days
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    <Phone className="w-4 h-4 mr-2" />
                    Contact Doctor
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
          
          {needingRefill.length > 0 && (
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold text-blue-800">Refills Needed</p>
                    <p className="text-sm text-blue-700">
                      {needingRefill.length} prescription(s) have 1 or fewer refills remaining
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Request Refills
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search prescriptions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedStatus('all')}
            size="sm"
          >
            All
          </Button>
          <Button
            variant={selectedStatus === 'active' ? 'default' : 'outline'}
            onClick={() => setSelectedStatus('active')}
            size="sm"
          >
            Active
          </Button>
          <Button
            variant={selectedStatus === 'completed' ? 'default' : 'outline'}
            onClick={() => setSelectedStatus('completed')}
            size="sm"
          >
            Completed
          </Button>
          <Button
            variant={selectedStatus === 'expired' ? 'default' : 'outline'}
            onClick={() => setSelectedStatus('expired')}
            size="sm"
          >
            Expired
          </Button>
        </div>
      </div>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {filteredPrescriptions.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No prescriptions found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedStatus !== 'all' 
                  ? "No prescriptions match your search criteria."
                  : "Your prescriptions will appear here when prescribed by your doctor."
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredPrescriptions.map((prescription) => {
            const daysUntilExpiry = getDaysUntilExpiry(prescription.expiryDate);
            const isExpiringSoon = daysUntilExpiry <= 30 && prescription.status === 'active';
            const needsRefill = prescription.refillsRemaining <= 1 && prescription.status === 'active';
            
            return (
              <Card key={prescription.id} className={isExpiringSoon ? 'border-orange-200' : ''}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <Pill className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold">
                            {prescription.medication} {prescription.dosage}
                          </h3>
                          <Badge className={getStatusColor(prescription.status)}>
                            {getStatusIcon(prescription.status)}
                            <span className="ml-1 capitalize">{prescription.status}</span>
                          </Badge>
                          {isExpiringSoon && (
                            <Badge variant="outline" className="text-orange-600 border-orange-200">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              Expires in {daysUntilExpiry} days
                            </Badge>
                          )}
                          {needsRefill && (
                            <Badge variant="outline" className="text-blue-600 border-blue-200">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              {prescription.refillsRemaining} refills left
                            </Badge>
                          )}
                        </div>
                        
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p><strong>Dosage:</strong> {prescription.frequency}</p>
                          <p><strong>Quantity:</strong> {prescription.quantity}</p>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>{prescription.doctor} • {prescription.department}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>Prescribed: {prescription.prescribedDate}</span>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground max-w-2xl">
                          {prescription.instructions}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedPrescription(prescription)}
                          >
                            <Info className="w-4 h-4 mr-2" />
                            Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Pill className="w-5 h-5" />
                              {prescription.medication} {prescription.dosage}
                            </DialogTitle>
                            <DialogDescription>
                              Prescribed by {prescription.doctor} on {prescription.prescribedDate}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-semibold mb-2">Medication Details</h4>
                                <div className="space-y-1 text-sm">
                                  <p><strong>Generic Name:</strong> {prescription.genericName || 'N/A'}</p>
                                  <p><strong>Dosage:</strong> {prescription.dosage}</p>
                                  <p><strong>Frequency:</strong> {prescription.frequency}</p>
                                  <p><strong>Quantity:</strong> {prescription.quantity}</p>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Prescription Info</h4>
                                <div className="space-y-1 text-sm">
                                  <p><strong>Status:</strong> {prescription.status}</p>
                                  <p><strong>Refills Remaining:</strong> {prescription.refillsRemaining}</p>
                                  <p><strong>Prescribed:</strong> {prescription.prescribedDate}</p>
                                  <p><strong>Expires:</strong> {prescription.expiryDate}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold mb-2">Instructions</h4>
                              <p className="text-sm text-muted-foreground">{prescription.instructions}</p>
                            </div>
                            
                            {prescription.sideEffects && prescription.sideEffects.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-2">Possible Side Effects</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {prescription.sideEffects.map((effect, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                      <div className="w-1 h-1 bg-muted-foreground rounded-full" />
                                      {effect}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {prescription.warnings && prescription.warnings.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-2 text-orange-700">Important Warnings</h4>
                                <ul className="text-sm text-orange-600 space-y-1">
                                  {prescription.warnings.map((warning, idx) => (
                                    <li key={idx} className="flex items-center gap-2">
                                      <AlertTriangle className="w-3 h-3" />
                                      {warning}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {prescription.refillHistory && prescription.refillHistory.length > 0 && (
                              <div>
                                <h4 className="font-semibold mb-2">Refill History</h4>
                                <div className="space-y-2">
                                  {prescription.refillHistory.map((refill, idx) => (
                                    <div key={idx} className="flex items-center justify-between p-2 border rounded text-sm">
                                      <div>
                                        <p className="font-medium">{refill.date}</p>
                                        <p className="text-muted-foreground">{refill.pharmacy}</p>
                                      </div>
                                      <p className="text-muted-foreground">{refill.quantity}</p>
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
                      
                      {prescription.status === 'active' && prescription.refillsRemaining > 0 && (
                        <Button size="sm">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Request Refill
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Summary Card */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <Pill className="w-5 h-5" />
            Prescription Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-green-600">{activePrescriptions.length}</p>
              <p className="text-sm text-green-700">Active</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{expiringSoon.length}</p>
              <p className="text-sm text-green-700">Expiring Soon</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{needingRefill.length}</p>
              <p className="text-sm text-green-700">Need Refills</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{prescriptions.length}</p>
              <p className="text-sm text-green-700">Total</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default MyPrescriptions;