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
import {
  Pill,
  Package,
  AlertTriangle,
  Calendar,
  DollarSign,
  Eye,
  Edit,
  Plus,
  Minus,
  Barcode,
  Thermometer
} from 'lucide-react';
import { Drug } from '../types';

interface DrugInventoryProps {
  drugs: Drug[];
}

const DrugInventory: React.FC<DrugInventoryProps> = ({ drugs }) => {
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  const [adjustmentQuantity, setAdjustmentQuantity] = useState('');
  const [adjustmentReason, setAdjustmentReason] = useState('');

  const getStockStatus = (drug: Drug) => {
    if (drug.quantity <= drug.reorderLevel) {
      return { status: 'Low Stock', color: 'bg-red-100 text-red-800 border-red-200', icon: <AlertTriangle className="w-3 h-3" /> };
    } else if (drug.quantity <= drug.reorderLevel * 1.5) {
      return { status: 'Medium Stock', color: 'bg-orange-100 text-orange-800 border-orange-200', icon: <Package className="w-3 h-3" /> };
    } else {
      return { status: 'Good Stock', color: 'bg-green-100 text-green-800 border-green-200', icon: <Package className="w-3 h-3" /> };
    }
  };

  const getExpiryStatus = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) {
      return { status: 'Expired', color: 'text-red-600', days: Math.abs(daysUntilExpiry) };
    } else if (daysUntilExpiry <= 30) {
      return { status: 'Expiring Soon', color: 'text-orange-600', days: daysUntilExpiry };
    } else if (daysUntilExpiry <= 90) {
      return { status: 'Expires Soon', color: 'text-yellow-600', days: daysUntilExpiry };
    } else {
      return { status: 'Good', color: 'text-green-600', days: daysUntilExpiry };
    }
  };

  const handleStockAdjustment = (drug: Drug, type: 'add' | 'remove') => {
    const quantity = parseInt(adjustmentQuantity);
    if (!quantity || quantity <= 0) {
      alert('Please enter a valid quantity');
      return;
    }

    console.log(`${type === 'add' ? 'Adding' : 'Removing'} ${quantity} units of ${drug.name}`);
    console.log('Reason:', adjustmentReason);
    
    alert(`Stock ${type === 'add' ? 'increased' : 'decreased'} by ${quantity} units for ${drug.name}`);
    setAdjustmentQuantity('');
    setAdjustmentReason('');
  };

  const handleReorder = (drug: Drug) => {
    const suggestedQuantity = drug.maxStockLevel - drug.quantity;
    console.log('Reordering drug:', drug.name, 'Suggested quantity:', suggestedQuantity);
    alert(`Reorder request created for ${drug.name}\nSuggested quantity: ${suggestedQuantity} ${drug.unit}\nSupplier: ${drug.supplier}`);
  };

  const handleEditDrug = (drug: Drug) => {
    console.log('Editing drug:', drug.name);
    alert(`Opening edit form for ${drug.name}`);
  };

  if (drugs.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Pill className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No drugs in inventory</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {drugs.map((drug) => {
        const stockStatus = getStockStatus(drug);
        const expiryStatus = getExpiryStatus(drug.expiryDate);
        
        return (
          <Card key={drug.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-foreground truncate">
                      {drug.name}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${stockStatus.color}`}
                    >
                      <span className="flex items-center gap-1">
                        {stockStatus.icon}
                        {stockStatus.status}
                      </span>
                    </Badge>
                    {drug.isControlled && (
                      <Badge variant="outline" className="text-xs bg-purple-100 text-purple-800 border-purple-200">
                        Controlled
                      </Badge>
                    )}
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      <span>{drug.quantity} {drug.unit} available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Pill className="w-4 h-4" />
                      <span>{drug.strength} {drug.dosageForm} - {drug.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className={expiryStatus.color}>
                        Expires: {drug.expiryDate} ({expiryStatus.days} days)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>Cost: ${drug.costPerUnit.toFixed(2)} | Sell: ${drug.sellingPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  {drug.quantity <= drug.reorderLevel && (
                    <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Reorder Required</span>
                      </div>
                      <p className="text-red-700 dark:text-red-300 text-xs mt-1">
                        Current: {drug.quantity} | Reorder Level: {drug.reorderLevel}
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
                        onClick={() => setSelectedDrug(drug)}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Drug Details</DialogTitle>
                        <DialogDescription>
                          {drug.name} - Batch {drug.batchNumber}
                        </DialogDescription>
                      </DialogHeader>
                      {selectedDrug && (
                        <div className="space-y-6">
                          {/* Basic Information */}
                          <div>
                            <h3 className="font-medium mb-3 flex items-center gap-2">
                              <Pill className="w-4 h-4" />
                              Drug Information
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Drug ID:</span>
                                <p>{selectedDrug.id}</p>
                              </div>
                              <div>
                                <span className="font-medium">Generic Name:</span>
                                <p>{selectedDrug.genericName}</p>
                              </div>
                              <div>
                                <span className="font-medium">Brand Name:</span>
                                <p>{selectedDrug.brandName || 'N/A'}</p>
                              </div>
                              <div>
                                <span className="font-medium">Category:</span>
                                <p>{selectedDrug.category}</p>
                              </div>
                              <div>
                                <span className="font-medium">Therapeutic Class:</span>
                                <p>{selectedDrug.therapeuticClass}</p>
                              </div>
                              <div>
                                <span className="font-medium">Strength:</span>
                                <p>{selectedDrug.strength}</p>
                              </div>
                              <div>
                                <span className="font-medium">Dosage Form:</span>
                                <p>{selectedDrug.dosageForm}</p>
                              </div>
                              <div>
                                <span className="font-medium">Manufacturer:</span>
                                <p>{selectedDrug.manufacturer}</p>
                              </div>
                            </div>
                          </div>

                          {/* Stock Information */}
                          <div>
                            <h3 className="font-medium mb-3 flex items-center gap-2">
                              <Package className="w-4 h-4" />
                              Stock Information
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Current Stock:</span>
                                <p className="font-bold text-lg">{selectedDrug.quantity} {selectedDrug.unit}</p>
                              </div>
                              <div>
                                <span className="font-medium">Stock Status:</span>
                                <Badge className={getStockStatus(selectedDrug).color}>
                                  {getStockStatus(selectedDrug).status}
                                </Badge>
                              </div>
                              <div>
                                <span className="font-medium">Reorder Level:</span>
                                <p>{selectedDrug.reorderLevel} {selectedDrug.unit}</p>
                              </div>
                              <div>
                                <span className="font-medium">Max Stock Level:</span>
                                <p>{selectedDrug.maxStockLevel} {selectedDrug.unit}</p>
                              </div>
                              <div>
                                <span className="font-medium">Batch Number:</span>
                                <p>{selectedDrug.batchNumber}</p>
                              </div>
                              <div>
                                <span className="font-medium">Supplier:</span>
                                <p>{selectedDrug.supplier}</p>
                              </div>
                            </div>
                          </div>

                          {/* Dates and Pricing */}
                          <div>
                            <h3 className="font-medium mb-3 flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              Dates & Pricing
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Manufacturing Date:</span>
                                <p>{selectedDrug.manufacturingDate}</p>
                              </div>
                              <div>
                                <span className="font-medium">Expiry Date:</span>
                                <p className={getExpiryStatus(selectedDrug.expiryDate).color}>
                                  {selectedDrug.expiryDate}
                                </p>
                              </div>
                              <div>
                                <span className="font-medium">Cost Per Unit:</span>
                                <p>${selectedDrug.costPerUnit.toFixed(2)}</p>
                              </div>
                              <div>
                                <span className="font-medium">Selling Price:</span>
                                <p>${selectedDrug.sellingPrice.toFixed(2)}</p>
                              </div>
                              <div>
                                <span className="font-medium">Last Updated:</span>
                                <p>{selectedDrug.lastUpdated}</p>
                              </div>
                            </div>
                          </div>

                          {/* Storage and Compliance */}
                          <div>
                            <h3 className="font-medium mb-3 flex items-center gap-2">
                              <Thermometer className="w-4 h-4" />
                              Storage & Compliance
                            </h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Storage Conditions:</span>
                                <p>{selectedDrug.storageConditions}</p>
                              </div>
                              <div>
                                <span className="font-medium">Controlled Substance:</span>
                                <p>{selectedDrug.isControlled ? 'Yes' : 'No'}</p>
                              </div>
                              <div>
                                <span className="font-medium">Requires Prescription:</span>
                                <p>{selectedDrug.requiresPrescription ? 'Yes' : 'No'}</p>
                              </div>
                              <div>
                                <span className="font-medium">Status:</span>
                                <p>{selectedDrug.isActive ? 'Active' : 'Inactive'}</p>
                              </div>
                              {selectedDrug.barcode && (
                                <div>
                                  <span className="font-medium">Barcode:</span>
                                  <p className="flex items-center gap-2">
                                    <Barcode className="w-4 h-4" />
                                    {selectedDrug.barcode}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Stock Adjustment */}
                          <div className="space-y-4">
                            <h3 className="font-medium flex items-center gap-2">
                              <Edit className="w-4 h-4" />
                              Stock Adjustment
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="adjustment-quantity">Quantity</Label>
                                <Input
                                  id="adjustment-quantity"
                                  type="number"
                                  placeholder="Enter quantity"
                                  value={adjustmentQuantity}
                                  onChange={(e) => setAdjustmentQuantity(e.target.value)}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="adjustment-reason">Reason</Label>
                                <Input
                                  id="adjustment-reason"
                                  placeholder="Reason for adjustment"
                                  value={adjustmentReason}
                                  onChange={(e) => setAdjustmentReason(e.target.value)}
                                />
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button 
                                variant="outline"
                                onClick={() => handleStockAdjustment(selectedDrug, 'add')}
                                disabled={!adjustmentQuantity || !adjustmentReason}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Stock
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleStockAdjustment(selectedDrug, 'remove')}
                                disabled={!adjustmentQuantity || !adjustmentReason}
                              >
                                <Minus className="w-4 h-4 mr-2" />
                                Remove Stock
                              </Button>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-4 border-t">
                            <Button onClick={() => handleEditDrug(selectedDrug)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit Drug
                            </Button>
                            {selectedDrug.quantity <= selectedDrug.reorderLevel && (
                              <Button variant="outline" onClick={() => handleReorder(selectedDrug)}>
                                <Package className="w-4 h-4 mr-2" />
                                Reorder
                              </Button>
                            )}
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  {drug.quantity <= drug.reorderLevel && (
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => handleReorder(drug)}
                    >
                      <Package className="w-3 h-3 mr-1" />
                      Reorder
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

export default DrugInventory;