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
  Package,
  AlertTriangle,
  ShoppingCart,
  Eye,
  CheckCircle,
  Truck,
  Calendar,
  DollarSign
} from 'lucide-react';
import { LowStockAlert } from '../types';

interface LowStockAlertsProps {
  alerts: LowStockAlert[];
}

const LowStockAlerts: React.FC<LowStockAlertsProps> = ({ alerts }) => {
  const [selectedAlert, setSelectedAlert] = useState<LowStockAlert | null>(null);
  const [orderQuantity, setOrderQuantity] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const getAlertColor = (alertLevel: string) => {
    switch (alertLevel) {
      case 'Critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'Warning': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAlertIcon = (alertLevel: string) => {
    switch (alertLevel) {
      case 'Critical': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'Warning': return <Package className="w-4 h-4 text-orange-600" />;
      default: return <Package className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStockUrgency = (currentStock: number, reorderLevel: number) => {
    const percentage = (currentStock / reorderLevel) * 100;
    if (currentStock === 0) {
      return { text: 'Out of Stock', color: 'text-red-600 font-bold' };
    } else if (percentage <= 50) {
      return { text: 'Critically Low', color: 'text-red-600' };
    } else if (percentage <= 100) {
      return { text: 'Below Reorder Level', color: 'text-orange-600' };
    } else {
      return { text: 'Normal', color: 'text-green-600' };
    }
  };

  const handleCreateOrder = (alert: LowStockAlert) => {
    const quantity = parseInt(orderQuantity) || alert.suggestedOrderQuantity;
    console.log('Creating order for:', alert.drugName);
    console.log('Quantity:', quantity);
    console.log('Supplier:', alert.supplier);
    console.log('Notes:', orderNotes);
    
    alert(`Purchase order created for ${alert.drugName}\nQuantity: ${quantity} units\nSupplier: ${alert.supplier}\nNotes: ${orderNotes}`);
    setOrderQuantity('');
    setOrderNotes('');
  };

  const handleQuickOrder = (alert: LowStockAlert) => {
    console.log('Quick order for:', alert.drugName, 'Quantity:', alert.suggestedOrderQuantity);
    alert(`Quick order placed for ${alert.drugName}\nQuantity: ${alert.suggestedOrderQuantity} units\nSupplier: ${alert.supplier}`);
  };

  const handleMarkAsOrdered = (alert: LowStockAlert) => {
    console.log('Marking as ordered:', alert.drugName);
    alert(`Alert marked as ordered for ${alert.drugName}`);
  };

  const handleContactSupplier = (alert: LowStockAlert) => {
    console.log('Contacting supplier:', alert.supplier);
    alert(`Contacting supplier: ${alert.supplier} for ${alert.drugName}`);
  };

  if (alerts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No low stock alerts</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const stockUrgency = getStockUrgency(alert.currentStock, alert.reorderLevel);
        
        return (
          <Card key={alert.id} className={`hover:shadow-md transition-shadow ${alert.alertLevel === 'Critical' ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-orange-500'}`}>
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
                    {alert.currentStock === 0 && (
                      <Badge variant="outline" className="text-xs bg-red-100 text-red-800 border-red-200">
                        OUT OF STOCK
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span>Current Stock: {alert.currentStock} units</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Reorder Level: {alert.reorderLevel} units</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      <span>Suggested Order: {alert.suggestedOrderQuantity} units</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      <span>Supplier: {alert.supplier}</span>
                    </div>
                    {alert.lastOrderDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Last Order: {alert.lastOrderDate}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2 p-2 rounded text-sm">
                    <span className={`font-medium ${stockUrgency.color}`}>
                      Status: {stockUrgency.text}
                    </span>
                  </div>

                  {alert.currentStock === 0 && (
                    <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Immediate Action Required</span>
                      </div>
                      <p className="text-red-700 dark:text-red-300 text-xs mt-1">
                        This drug is out of stock and needs immediate reordering.
                      </p>
                    </div>
                  )}

                  {alert.alertLevel === 'Critical' && alert.currentStock > 0 && (
                    <div className="mt-2 p-2 bg-orange-50 dark:bg-orange-950 border border-orange-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-orange-800 dark:text-orange-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Critical Stock Level</span>
                      </div>
                      <p className="text-orange-700 dark:text-orange-300 text-xs mt-1">
                        Stock is critically low. Order immediately to avoid stockout.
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
                        <DialogTitle>Low Stock Alert Details</DialogTitle>
                        <DialogDescription>
                          {alert.drugName} - Stock Management
                        </DialogDescription>
                      </DialogHeader>
                      {selectedAlert && (
                        <div className="space-y-4">
                          <div className={`p-3 rounded-lg ${selectedAlert.alertLevel === 'Critical' ? 'bg-red-50 dark:bg-red-950 border border-red-200' : 'bg-orange-50 dark:bg-orange-950 border border-orange-200'}`}>
                            <div className="flex items-center gap-2 mb-2">
                              {getAlertIcon(selectedAlert.alertLevel)}
                              <span className="font-medium">
                                {selectedAlert.alertLevel} Stock Alert
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {getStockUrgency(selectedAlert.currentStock, selectedAlert.reorderLevel).text}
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
                              <span className="font-medium">Current Stock:</span>
                              <p className="font-bold text-lg">{selectedAlert.currentStock} units</p>
                            </div>
                            <div>
                              <span className="font-medium">Reorder Level:</span>
                              <p>{selectedAlert.reorderLevel} units</p>
                            </div>
                            <div>
                              <span className="font-medium">Suggested Order:</span>
                              <p>{selectedAlert.suggestedOrderQuantity} units</p>
                            </div>
                            <div>
                              <span className="font-medium">Supplier:</span>
                              <p>{selectedAlert.supplier}</p>
                            </div>
                            {selectedAlert.lastOrderDate && (
                              <div>
                                <span className="font-medium">Last Order Date:</span>
                                <p>{selectedAlert.lastOrderDate}</p>
                              </div>
                            )}
                            <div>
                              <span className="font-medium">Alert Created:</span>
                              <p>{selectedAlert.createdDate}</p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h3 className="font-medium flex items-center gap-2">
                              <ShoppingCart className="w-4 h-4" />
                              Create Purchase Order
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="order-quantity">Order Quantity</Label>
                                <Input
                                  id="order-quantity"
                                  type="number"
                                  placeholder={selectedAlert.suggestedOrderQuantity.toString()}
                                  value={orderQuantity}
                                  onChange={(e) => setOrderQuantity(e.target.value)}
                                />
                                <p className="text-xs text-muted-foreground">
                                  Suggested: {selectedAlert.suggestedOrderQuantity} units
                                </p>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="order-notes">Order Notes</Label>
                                <Textarea
                                  id="order-notes"
                                  placeholder="Special instructions or notes..."
                                  value={orderNotes}
                                  onChange={(e) => setOrderNotes(e.target.value)}
                                  rows={2}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-4 border-t">
                            <Button onClick={() => handleCreateOrder(selectedAlert)}>
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Create Order
                            </Button>
                            <Button 
                              variant="outline" 
                              onClick={() => handleQuickOrder(selectedAlert)}
                            >
                              <Package className="w-4 h-4 mr-2" />
                              Quick Order ({selectedAlert.suggestedOrderQuantity})
                            </Button>
                            <Button 
                              variant="outline" 
                              onClick={() => handleContactSupplier(selectedAlert)}
                            >
                              <Truck className="w-4 h-4 mr-2" />
                              Contact Supplier
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  {alert.status === 'Active' ? (
                    <Button 
                      variant={alert.alertLevel === 'Critical' ? 'destructive' : 'default'}
                      size="sm"
                      onClick={() => handleQuickOrder(alert)}
                    >
                      <ShoppingCart className="w-3 h-3 mr-1" />
                      Order
                    </Button>
                  ) : alert.status === 'Ordered' ? (
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Ordered
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Resolved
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

export default LowStockAlerts;