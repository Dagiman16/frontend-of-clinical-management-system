import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  Users, 
  MapPin, 
  Calendar,
  Activity,
  Settings,
  Eye
} from 'lucide-react';
import { Hospital } from '../types';

interface HospitalsListProps {
  hospitals: Hospital[];
  onViewHospital: (hospital: Hospital) => void;
  onEditHospital: (hospital: Hospital) => void;
}

function HospitalsList({ hospitals, onViewHospital, onEditHospital }: HospitalsListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Inactive':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatLastActivity = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Registered Hospitals</h3>
        <Badge variant="outline" className="text-sm">
          {hospitals.length} Total
        </Badge>
      </div>

      <div className="space-y-4">
        {hospitals.map((hospital) => (
          <div 
            key={hospital.id} 
            className="border rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg dark:bg-blue-900">
                    <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{hospital.name}</h4>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {hospital.location}
                    </div>
                  </div>
                  <Badge className={getStatusColor(hospital.status)}>
                    {hospital.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      <span className="font-medium">{hospital.totalUsers}</span> users
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      Registered {formatDate(hospital.registeredDate)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      Active {formatLastActivity(hospital.lastActivity)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 p-3 bg-gray-50 rounded-lg dark:bg-gray-900">
                  <div className="text-sm">
                    <span className="font-medium">Admin:</span> {hospital.adminName}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {hospital.adminEmail}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 ml-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onViewHospital(hospital)}
                  className="flex items-center gap-2"
                >
                  <Eye className="h-4 w-4" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEditHospital(hospital)}
                  className="flex items-center gap-2"
                >
                  <Settings className="h-4 w-4" />
                  Manage
                </Button>
              </div>
            </div>
          </div>
        ))}

        {hospitals.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Building2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No hospitals registered yet</p>
          </div>
        )}
      </div>
    </Card>
  );
}

export default HospitalsList;