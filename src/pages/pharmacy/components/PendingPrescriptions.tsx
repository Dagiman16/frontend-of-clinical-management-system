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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  FileText,
  User,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Stethoscope,
  Pill,
  DollarSign,
  MessageSquare
} from 'lucide-react';
import { Prescription } from '../types';

interface PendingPrescriptionsProps {
  prescriptions: Prescription[];
}

const PendingPrescriptions: React.FC<PendingPrescriptionsProps> = ({ prescriptions }) => {
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [pharmacistNotes, setPharmacistNotes] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'Dispensed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'Needs Clarification': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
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

  const handleApprovePrescription = (prescription: Prescription) => {
    console.log('Approving prescription:', prescription.id);
    alert(`Prescription ${prescription.id} approved for ${prescription.patientName}`);
  };

  const handleRejectPrescription = (prescription: Prescription) => {
    console.log('Rejecting prescription:', prescription.id, 'Notes:', pharmacistNotes);
    alert(`Prescription ${prescription.id} rejected. Reason: ${pharmacistNotes}`);
    setPharmacistNotes('');
  };

  const handleNeedsClarification = (prescription: Prescription) => {
    console.log('Requesting clarification for prescription:', prescription.id, 'Notes:', pharmacistNotes);
    alert(`Clarification requested for prescription ${prescription.id}. Notes sent to prescribing physician.`);
    setPharmacistNotes('');
  };

  const handleDispenseMedication = (prescription: Prescription) => {
    console.log('Dispensing medication for prescription:', prescription.id);
    alert(`Dispensing medications for ${prescription.patientName}. Prescription ${prescription.id} completed.`);
  };

  if (prescriptions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No pending prescriptions</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {prescriptions.map((prescription) => (
        <Card key={prescription.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-medium text-foreground truncate">
                    {prescription.patientName}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(prescription.status)}`}
                  >
                    {prescription.status}
                  </Badge>
                  {prescription.priority !== 'Normal' && (
                    <Badge variant="outline" className={`text-xs ${getPriorityColor(prescription.priority)}`}>
                      {prescription.priority}
                    </Badge>
                  )}
                  {prescription.patientAllergies && prescription.patientAllergies.length > 0 && (
                    <Badge variant="outline" className="text-xs bg-red-100 text-red-800 border-red-200">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Allergies
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{prescription.patientAge}y, {prescription.patientGender} - {prescription.patientType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    <span>{prescription.doctorName} - {prescription.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Prescribed: {prescription.prescriptionDate} at {prescription.prescriptionTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill className="w-4 h-4" />
                    <span>{prescription.medications.length} medication(s)</span>
                  </div>
                  {prescription.totalCost && (
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>Total: ${prescription.totalCost.toFixed(2)} {prescription.insuranceCovered && '(Insurance)'}</span>
                    </div>
                  )}
                </div>

                {prescription.patientAllergies && prescription.patientAllergies.length > 0 && (
                  <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                    <span className="font-medium text-red-800 dark:text-red-200">Allergies: </span>
                    <span className="text-red-700 dark:text-red-300">{prescription.patientAllergies.join(', ')}</span>
                  </div>
                )}

                {prescription.notes && (
                  <div className="mt-2 p-2 bg-muted rounded text-sm">
                    <span className="font-medium">Doctor's Notes: </span>
                    {prescription.notes}
                  </div>
                )}

                {prescription.pharmacistNotes && (
                  <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 rounded text-sm">
                    <span className="font-medium text-yellow-800 dark:text-yellow-200">Pharmacist Notes: </span>
                    <span className="text-yellow-700 dark:text-yellow-300">{prescription.pharmacistNotes}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedPrescription(prescription)}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Prescription Details</DialogTitle>
                      <DialogDescription>
                        {prescription.patientName} - Prescription {prescription.id}
                      </DialogDescription>
                    </DialogHeader>
                    {selectedPrescription && (
                      <div className="space-y-6">
                        {/* Patient Information */}
                        <div>
                          <h3 className="font-medium mb-3 flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Patient Information
                          </h3>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Name:</span>
                              <p>{selectedPrescription.patientName}</p>
                            </div>
                            <div>
                              <span className="font-medium">Age/Gender:</span>
                              <p>{selectedPrescription.patientAge} years, {selectedPrescription.patientGender}</p>
                            </div>
                            <div>
                              <span className="font-medium">Phone:</span>
                              <p>{selectedPrescription.patientPhone}</p>
                            </div>
                            <div>
                              <span className="font-medium">Patient Type:</span>
                              <p>{selectedPrescription.patientType}</p>
                            </div>
                            {selectedPrescription.patientAllergies && selectedPrescription.patientAllergies.length > 0 && (
                              <div className="col-span-2">
                                <span className="font-medium text-red-600">Allergies:</span>
                                <p className="text-red-600">{selectedPrescription.patientAllergies.join(', ')}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Prescription Information */}
                        <div>
                          <h3 className="font-medium mb-3 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            Prescription Information
                          </h3>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Prescription ID:</span>
                              <p>{selectedPrescription.id}</p>
                            </div>
                            <div>
                              <span className="font-medium">Status:</span>
                              <Badge className={getStatusColor(selectedPrescription.status)}>
                                {selectedPrescription.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="font-medium">Doctor:</span>
                              <p>{selectedPrescription.doctorName}</p>
                            </div>
                            <div>
                              <span className="font-medium">Department:</span>
                              <p>{selectedPrescription.department}</p>
                            </div>
                            <div>
                              <span className="font-medium">Prescribed:</span>
                              <p>{selectedPrescription.prescriptionDate} at {selectedPrescription.prescriptionTime}</p>
                            </div>
                            <div>
                              <span className="font-medium">Priority:</span>
                              <p className={getPriorityColor(selectedPrescription.priority)}>
                                {selectedPrescription.priority}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Medications */}
                        <div>
                          <h3 className="font-medium mb-3 flex items-center gap-2">
                            <Pill className="w-4 h-4" />
                            Prescribed Medications
                          </h3>
                          <div className="space-y-3">
                            {selectedPrescription.medications.map((med, index) => (
                              <div key={med.id} className="border rounded-lg p-4">
                                <div className="flex items-start justify-between mb-2">
                                  <div>
                                    <h4 className="font-medium">{med.drugName}</h4>
                                    {med.genericName && med.genericName !== med.drugName && (
                                      <p className="text-sm text-muted-foreground">Generic: {med.genericName}</p>
                                    )}
                                  </div>
                                  <Badge variant="outline" className="text-xs">
                                    ${med.cost.toFixed(2)}
                                  </Badge>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="font-medium">Strength:</span>
                                    <p>{med.strength}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Form:</span>
                                    <p>{med.dosageForm}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Quantity:</span>
                                    <p>{med.quantity} {med.unit}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Route:</span>
                                    <p>{med.route}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Dosage:</span>
                                    <p>{med.dosage}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Frequency:</span>
                                    <p>{med.frequency}</p>
                                  </div>
                                  <div>
                                    <span className="font-medium">Duration:</span>
                                    <p>{med.duration}</p>
                                  </div>
                                </div>
                                {med.instructions && (
                                  <div className="mt-2">
                                    <span className="font-medium">Instructions:</span>
                                    <p className="text-sm text-muted-foreground">{med.instructions}</p>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Notes */}
                        {selectedPrescription.notes && (
                          <div>
                            <span className="font-medium">Doctor's Notes:</span>
                            <p className="text-sm text-muted-foreground mt-1 p-3 bg-muted rounded">
                              {selectedPrescription.notes}
                            </p>
                          </div>
                        )}

                        {/* Pharmacist Actions */}
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="pharmacist-notes">Pharmacist Notes</Label>
                            <Textarea
                              id="pharmacist-notes"
                              placeholder="Add notes for approval, rejection, or clarification..."
                              value={pharmacistNotes}
                              onChange={(e) => setPharmacistNotes(e.target.value)}
                              rows={3}
                            />
                          </div>

                          <div className="flex gap-2 pt-4 border-t">
                            {selectedPrescription.status === 'Pending' && (
                              <>
                                <Button onClick={() => handleApprovePrescription(selectedPrescription)}>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Approve
                                </Button>
                                <Button variant="outline" onClick={() => handleNeedsClarification(selectedPrescription)}>
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  Need Clarification
                                </Button>
                                <Button variant="destructive" onClick={() => handleRejectPrescription(selectedPrescription)}>
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Reject
                                </Button>
                              </>
                            )}
                            {selectedPrescription.status === 'Approved' && (
                              <Button onClick={() => handleDispenseMedication(selectedPrescription)}>
                                <Pill className="w-4 h-4 mr-2" />
                                Dispense Medication
                              </Button>
                            )}
                            {selectedPrescription.status === 'Needs Clarification' && (
                              <>
                                <Button onClick={() => handleApprovePrescription(selectedPrescription)}>
                                  <CheckCircle className="w-4 h-4 mr-2" />
                                  Approve After Clarification
                                </Button>
                                <Button variant="destructive" onClick={() => handleRejectPrescription(selectedPrescription)}>
                                  <XCircle className="w-4 h-4 mr-2" />
                                  Reject
                                </Button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>

                {prescription.status === 'Pending' && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleApprovePrescription(prescription)}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Approve
                  </Button>
                )}

                {prescription.status === 'Approved' && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => handleDispenseMedication(prescription)}
                  >
                    <Pill className="w-3 h-3 mr-1" />
                    Dispense
                  </Button>
                )}

                {prescription.status === 'Needs Clarification' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                  >
                    <MessageSquare className="w-3 h-3 mr-1" />
                    Clarify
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

export default PendingPrescriptions;