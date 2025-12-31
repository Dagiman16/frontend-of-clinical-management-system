import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Bed,
  Users,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Ward } from '../types';

interface WardOccupancyProps {
  wards: Ward[];
}

const WardOccupancy: React.FC<WardOccupancyProps> = ({ wards }) => {
  const getOccupancyColor = (occupancyRate: number) => {
    if (occupancyRate >= 90) return 'text-red-600';
    if (occupancyRate >= 75) return 'text-orange-600';
    return 'text-green-600';
  };

  const getOccupancyBadgeColor = (occupancyRate: number) => {
    if (occupancyRate >= 90) return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    if (occupancyRate >= 75) return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
  };

  const getProgressColor = (occupancyRate: number) => {
    if (occupancyRate >= 90) return 'bg-red-500';
    if (occupancyRate >= 75) return 'bg-orange-500';
    return 'bg-green-500';
  };

  if (wards.length === 0) {
    return (
      <div className="text-center py-8">
        <Bed className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">No ward data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {wards.map((ward) => {
        const occupancyRate = Math.round((ward.occupiedBeds / ward.totalBeds) * 100);
        
        return (
          <Card key={ward.id} className="hover:shadow-sm transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Bed className="w-5 h-5 text-blue-500" />
                  <h4 className="font-semibold text-foreground">{ward.name}</h4>
                </div>
                <Badge className={getOccupancyBadgeColor(occupancyRate)}>
                  {occupancyRate}% occupied
                </Badge>
              </div>
              
              <div className="space-y-3">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Bed Occupancy</span>
                    <span>{ward.occupiedBeds}/{ward.totalBeds} beds</span>
                  </div>
                  <div className="relative">
                    <Progress 
                      value={occupancyRate} 
                      className="h-2"
                    />
                    <div 
                      className={`absolute top-0 left-0 h-2 rounded-full transition-all ${getProgressColor(occupancyRate)}`}
                      style={{ width: `${occupancyRate}%` }}
                    />
                  </div>
                </div>
                
                {/* Bed Statistics */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="w-4 h-4 text-blue-500" />
                      <span className="font-semibold text-blue-600">{ward.occupiedBeds}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Occupied</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-semibold text-green-600">{ward.availableBeds}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Available</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Bed className="w-4 h-4 text-gray-500" />
                      <span className="font-semibold text-gray-600">{ward.totalBeds}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                </div>
                
                {/* Status Indicator */}
                <div className="flex items-center gap-2 pt-2 border-t">
                  {occupancyRate >= 90 ? (
                    <>
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-600 font-medium">Near Capacity</span>
                    </>
                  ) : occupancyRate >= 75 ? (
                    <>
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                      <span className="text-sm text-orange-600 font-medium">High Occupancy</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm text-green-600 font-medium">Good Availability</span>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      
      {/* Summary Card */}
      <Card className="bg-muted/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bed className="w-5 h-5 text-blue-500" />
              <span className="font-semibold">Hospital Summary</span>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Total Available Beds</div>
              <div className="text-lg font-bold text-green-600">
                {wards.reduce((acc, ward) => acc + ward.availableBeds, 0)}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">
                {wards.reduce((acc, ward) => acc + ward.occupiedBeds, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Occupied</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">
                {wards.reduce((acc, ward) => acc + ward.availableBeds, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Available</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-bold text-gray-600">
                {wards.reduce((acc, ward) => acc + ward.totalBeds, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Beds</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WardOccupancy;