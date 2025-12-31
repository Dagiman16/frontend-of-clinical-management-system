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
  Calendar,
  AlertTriangle,
  Package,
  Trash2,
  Eye,
  CheckCircle,
  Clock
} from 'lucide-react';
import { ExpiryAlert } from '../types';

interface ExpiryAlertsProps {
  alerts: ExpiryAlert[];
}

const ExpiryAlerts: React.FC<ExpiryAlertsProps> = ({ alerts }) => {
  const [selectedAlert, setSelectedAlert] = useState<ExpiryAlert | null>(null);
  const [disposalNotes, setDisposalNotes] = useState('');

  const getAlertColor = (alertLevel: string) => {
    switch (alertLevel) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'Warning': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAlertIcon = (alertLevel: string) => {
    switch (alertLevel) {
      case 'Critical': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'Warning': return <Clock className="w-4 h-4 text-orange-600" />;
      case 'Info': return <Calendar className="w-4 h-4 text-blue-600" />;
      default: return <Calendar className="w-4 h-4 text-gray-600" />;
    }
  };

  const getExpiryUrgency = (daysUntilExpiry: number) => {
    if (daysUntilExpiry < 0) {
      return { text: `Expired ${Math.abs(daysUntilExpiry)} days ago`, color: 'text-red-600 font-bold' };
    } else if (daysUntilExpiry === 0) {
      return { text: 'Expires today', color: 'text-red-600 font-bold' };
    } else if (daysUntilExpiry <= 7) {
      return { text: `Expires in ${daysUntilExpiry} days`, color: 'text-red-600' };
    } else if (daysUntilExpiry <= 30) {
      return { text: `Expires in ${daysUntilExpiry} days`, color: 'text-orange-600' };
    } else {
      return { text: `Expires in ${daysUntilExpiry} days`, color: 'text-blue-600' };
    }
  };

  const handleAcknowledgeAlert = (alert: ExpiryAlert) => {
    console.log('Acknowledging expiry alert:', alert.id);
    alert(`Alert acknowledged for ${alert.drugName} - Batch ${alert.batchNumber}`);
  };

  const handleDisposeExpired = (alert: ExpiryAlert) => {
    console.log('Disposing expired drug:', alert.drugName, 'Notes:', disposalNotes);
    alert(`Disposal initiated for ${alert.drugName} - Batch ${alert.batchNumber}\nQuantity: ${alert.quantity}\nNotes: ${disposalNotes}`);
    setDisposalNotes('');
  };

  const handleReturnToSupplier = (alert: ExpiryAlert) => {
    console.log('Returning to supplier:', alert.drugName);
    alert(`Return request created for ${alert.drugName} - Batch ${alert.batchNumber}`);
  };

  const handleMarkAsResolved = (alert: ExpiryAlert) => {
    console.log('Marking alert as resolved:', alert.id);
    alert(`Alert resolved for ${alert.drugName} - Batch ${alert.batchNumber}`);
  };

  if (alerts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No expiry alerts</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const expiryUrgency = getExpiryUrgency(alert.daysUntilExpiry);
        
        return (
          <Card key={alert.id} className={`hover:shadow-md transition-shadow ${alert.alertLevel === 'Critical' ? 'border-l-4 border-l-red-500' : alert.alertLevel === 'Warning' ? 'border-l-4 border-l-orange-500' : 'border-l-4 border-l-blue-500'}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {getAlertIcon(alert.alertLevel)}
                    <h4 className="font-medium text-foreground truncate">
                      {alert.drugName}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getAlertColor(alert.alertLevel)}`}
                    >
                      {alert.alertLevel}
                    </Badge>
                    {alert.daysUntilExpiry <= 0 && (
                      <Badge variant="outline" className="text-xs bg-red-100 text-red-800 border-red-200">
                        EXPIRED
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span>Batch: {alert.batchNumber} | Quantity: {alert.quantity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Expiry Date: {alert.expiryDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span className={expiryUrgency.color}>
                        {expiryUrgency.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Alert created: {alert.createdDate}</span>
                    </div>
                  </div>

                  {alert.daysUntilExpiry <= 0 && (
                    <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Immediate Action Required</span>
                      </div>
                      <p className="text-red-700 dark:text-red-300 text-xs mt-1">
                        This drug has expired and must be removed from inventory immediately.
                      </p>
                    </div>
                  )}

                  {alert.daysUntilExpiry > 0 && alert.daysUntilExpiry <= 7 && (
                    <div className="mt-2 p-2 bg-orange-50 dark:bg-orange-950 border border-orange-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-orange-800 dark:text-orange-200">
                        <Clock className="w-4 h-4" />
                        <span className="font-medium">Urgent Action Needed</span>
                      </div>
                      <p className="text-orange-700 dark:text-orange-300 text-xs mt-1">
                        This drug expires within a week. Consider disposal or return to supplier.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedAlert(alert)}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Expiry Alert Details</DialogTitle>
                        <DialogDescription>
                          {alert.drugName} - Batch {alert.batchNumber}
                        </DialogDescription>
                      </DialogHeader>
                      {selectedAlert && (
                        <div className="space-y-4">
                          <div className={`p-3 rounded-lg ${selectedAlert.alertLevel === 'Critical' ? 'bg-red-50 dark:bg-red-950 border border-red-200' : selectedAlert.alertLevel === 'Warning' ? 'bg-orange-50 dark:bg-orange-950 border border-orange-200' : 'bg-blue-50 dark:bg-blue-950 border border-blue-200'}`}>
                            <div className="flex items-center gap-2 mb-2">
                              {getAlertIcon(selectedAlert.alertLevel)}
                              <span className="font-medium">
                                {selectedAlert.alertLevel} Alert
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {getExpiryUrgency(selectedAlert.daysUntilExpiry).text}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Drug Name:</span>
                              <p>{selectedAlert.drugName}</p>
                            </div>
                            <div>
                              <span className="font-medium">Alert Level:</span>
                              <Badge className={getAlertColor(selectedAlert.alertLevel)}>
                                {selectedAlert.alertLevel}
                              </Badge>
                            </div>
                            <div>
                              <span className="font-medium">Batch Number:</span>
                              <p>{selectedAlert.batchNumber}</p>
                            </div>
                            <div>
                              <span className="font-medium">Quantity:</span>
                              <p>{selectedAlert.quantity} units</p>
                            </div>
                            <div>
                              <span className="font-medium">Expiry Date:</span>
                              <p className={getExpiryUrgency(selectedAlert.daysUntilExpiry).color}>
                                {selectedAlert.expiryDate}
                              </p>
                            </div>
                            <div>
                              <span className="font-medium">Days Until Expiry:</span>
                              <p className={getExpiryUrgency(selectedAlert.daysUntilExpiry).color}>
                                {selectedAlert.daysUntilExpiry} days
                              </p>
                            </div>
                            <div>
                              <span className="font-medium">Alert Created:</span>
                              <p>{selectedAlert.createdDate}</p>
                            </div>
                            <div>
                              <span className="font-medium">Status:</span>
                              <p>{selectedAlert.status}</p>
                            </div>
                          </div>

                          {selectedAlert.daysUntilExpiry <= 0 && (
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="disposal-notes">Disposal Notes</Label>
                                <Textarea
                                  id="disposal-notes"
                                  placeholder="Enter disposal method and notes..."
                                  value={disposalNotes}
                                  onChange={(e) => setDisposalNotes(e.target.value)}
                                  rows={3}
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button 
                                  variant="destructive"
                                  onClick={() => handleDisposeExpired(selectedAlert)}
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Dispose Expired Drug
                                </Button>
                                <Button 
                                  variant="outline"
                                  onClick={() => handleReturnToSupplier(selectedAlert)}
                                >
                                  <Package className="w-4 h-4 mr-2" />
                                  Return to Supplier
                                </Button>
                              </div>
                            </div>
                          )}

                          {selectedAlert.daysUntilExpiry > 0 && (
                            <div className="flex gap-2 pt-4 border-t">
                              <Button onClick={() => handleAcknowledgeAlert(selectedAlert)}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Acknowledge Alert
                              </Button>
                              <Button variant="outline" onClick={() => handleReturnToSupplier(selectedAlert)}>
                                <Package className="w-4 h-4 mr-2" />
                                Return to Supplier
                              </Button>
                              <Button variant="outline" onClick={() => handleMarkAsResolved(selectedAlert)}>
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Mark Resolved
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  {alert.daysUntilExpiry <= 0 ? (
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleDisposeExpired(alert)}
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Dispose
                    </Button>
                  ) : alert.status === 'Active' ? (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleAcknowledgeAlert(alert)}
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Acknowledge
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Acknowledged
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default ExpiryAlerts;