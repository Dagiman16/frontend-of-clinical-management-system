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
  Microscope,
  Settings,
  AlertTriangle,
  CheckCircle,
  Clock,
  Wrench,
  Calendar,
  MapPin,
  Eye,
  Activity
} from 'lucide-react';
import { Equipment } from '../types';

interface EquipmentStatusProps {
  equipment: Equipment[];
}

const EquipmentStatus: React.FC<EquipmentStatusProps> = ({ equipment }) => {
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800 border-green-200';
      case 'In Use': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Maintenance': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Out of Order': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Available': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'In Use': return <Activity className="w-4 h-4 text-blue-600" />;
      case 'Maintenance': return <Wrench className="w-4 h-4 text-orange-600" />;
      case 'Out of Order': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getMaintenanceStatus = (equipment: Equipment) => {
    const nextMaintenance = new Date(equipment.nextMaintenance);
    const today = new Date();
    const daysUntil = Math.ceil((nextMaintenance.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntil < 0) {
      return { status: 'overdue', color: 'text-red-600', text: `${Math.abs(daysUntil)} days overdue` };
    } else if (daysUntil <= 7) {
      return { status: 'due-soon', color: 'text-orange-600', text: `Due in ${daysUntil} days` };
    } else {
      return { status: 'ok', color: 'text-green-600', text: `Due in ${daysUntil} days` };
    }
  };

  const getCalibrationStatus = (equipment: Equipment) => {
    const calibrationDue = new Date(equipment.calibrationDue);
    const today = new Date();
    const daysUntil = Math.ceil((calibrationDue.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntil < 0) {
      return { status: 'overdue', color: 'text-red-600', text: `${Math.abs(daysUntil)} days overdue` };
    } else if (daysUntil <= 14) {
      return { status: 'due-soon', color: 'text-orange-600', text: `Due in ${daysUntil} days` };
    } else {
      return { status: 'ok', color: 'text-green-600', text: `Due in ${daysUntil} days` };
    }
  };

  const handleUseEquipment = (equipment: Equipment) => {
    console.log('Using equipment:', equipment.name);
    alert(`Starting to use ${equipment.name}. Status changed to "In Use".`);
  };

  const handleMaintenanceRequest = (equipment: Equipment) => {
    console.log('Requesting maintenance for:', equipment.name);
    alert(`Maintenance request submitted for ${equipment.name}`);
  };

  const handleCalibrationRequest = (equipment: Equipment) => {
    console.log('Requesting calibration for:', equipment.name);
    alert(`Calibration request submitted for ${equipment.name}`);
  };

  if (equipment.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Microscope className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No equipment data</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {equipment.map((item) => {
        const maintenanceStatus = getMaintenanceStatus(item);
        const calibrationStatus = getCalibrationStatus(item);
        
        return (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium text-foreground truncate">
                      {item.name}
                    </h4>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getStatusColor(item.status)}`}
                    >
                      <span className="flex items-center gap-1">
                        {getStatusIcon(item.status)}
                        {item.status}
                      </span>
                    </Badge>
                  </div>
                  
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      <span>{item.type} - {item.model}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{item.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      <span className={maintenanceStatus.color}>
                        Maintenance: {maintenanceStatus.text}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className={calibrationStatus.color}>
                        Calibration: {calibrationStatus.text}
                      </span>
                    </div>
                  </div>

                  {(maintenanceStatus.status === 'overdue' || calibrationStatus.status === 'overdue') && (
                    <div className="mt-2 p-2 bg-red-50 dark:bg-red-950 border border-red-200 rounded text-sm">
                      <div className="flex items-center gap-2 text-red-800 dark:text-red-200">
                        <AlertTriangle className="w-4 h-4" />
                        <span className="font-medium">Action Required</span>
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
                        onClick={() => setSelectedEquipment(item)}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Equipment Details</DialogTitle>
                        <DialogDescription>
                          {item.name} - {item.model}
                        </DialogDescription>
                      </DialogHeader>
                      {selectedEquipment && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Equipment ID:</span>
                              <p>{selectedEquipment.id}</p>
                            </div>
                            <div>
                              <span className="font-medium">Status:</span>
                              <Badge className={getStatusColor(selectedEquipment.status)}>
                                {selectedEquipment.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="font-medium">Name:</span>
                              <p>{selectedEquipment.name}</p>
                            </div>
                            <div>
                              <span className="font-medium">Type:</span>
                              <p>{selectedEquipment.type}</p>
                            </div>
                            <div>
                              <span className="font-medium">Model:</span>
                              <p>{selectedEquipment.model}</p>
                            </div>
                            <div>
                              <span className="font-medium">Serial Number:</span>
                              <p>{selectedEquipment.serialNumber}</p>
                            </div>
                            <div>
                              <span className="font-medium">Location:</span>
                              <p>{selectedEquipment.location}</p>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-medium mb-3">Maintenance Schedule</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Last Maintenance:</span>
                                <p>{selectedEquipment.lastMaintenance}</p>
                              </div>
                              <div>
                                <span className="font-medium">Next Maintenance:</span>
                                <p className={getMaintenanceStatus(selectedEquipment).color}>
                                  {selectedEquipment.nextMaintenance}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="font-medium mb-3">Calibration Schedule</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="font-medium">Last Calibration:</span>
                                <p>{selectedEquipment.calibrationDate}</p>
                              </div>
                              <div>
                                <span className="font-medium">Calibration Due:</span>
                                <p className={getCalibrationStatus(selectedEquipment).color}>
                                  {selectedEquipment.calibrationDue}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-4 border-t">
                            {selectedEquipment.status === 'Available' && (
                              <Button onClick={() => handleUseEquipment(selectedEquipment)}>
                                <Activity className="w-4 h-4 mr-2" />
                                Use Equipment
                              </Button>
                            )}
                            <Button variant="outline" onClick={() => handleMaintenanceRequest(selectedEquipment)}>
                              <Wrench className="w-4 h-4 mr-2" />
                              Request Maintenance
                            </Button>
                            <Button variant="outline" onClick={() => handleCalibrationRequest(selectedEquipment)}>
                              <Settings className="w-4 h-4 mr-2" />
                              Request Calibration
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  {item.status === 'Available' && (
                    <Button 
                      variant="default" 
                      size="sm"
                      onClick={() => handleUseEquipment(item)}
                    >
                      <Activity className="w-3 h-3 mr-1" />
                      Use
                    </Button>
                  )}

                  {item.status === 'Maintenance' && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled
                    >
                      <Wrench className="w-3 h-3 mr-1" />
                      Maintenance
                    </Button>
                  )}

                  {item.status === 'Out of Order' && (
                    <Button 
                      variant="destructive" 
                      size="sm"
                      disabled
                    >
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Out of Order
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

export default EquipmentStatus;