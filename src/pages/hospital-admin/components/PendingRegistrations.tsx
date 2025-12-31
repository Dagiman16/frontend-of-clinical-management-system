import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';
import { PendingRegistration } from '../types';

interface PendingRegistrationsProps {
  registrations: PendingRegistration[];
  onReviewRegistration: (value: boolean) => void;
}

function PendingRegistrations({ registrations, onReviewRegistration }: PendingRegistrationsProps) {
  
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Doctor': return 'role-badge-doctor';
      case 'Nurse': return 'role-badge-nurse';
      case 'Staff': return 'role-badge-staff';
      default: return 'role-badge-staff';
    }
  };

  return (
    <Card className="content-card">
      <div className="card-header">
        <h3 className="card-title">
          Pending Registrations
          {registrations.length > 0 && (
            <Badge className="header-badge">{registrations.length}</Badge>
          )}
        </h3>
      </div>
      
      <div className="registrations-list">
        {registrations.slice(0, 3).map((registration) => (
          <div key={registration.id} className="registration-item">
            <div className="registration-info">
              <div className="registration-header">
                <span className="registration-name">{registration.name}</span>
                <Badge className={getRoleColor(registration.role)} variant="outline">
                  {registration.role}
                </Badge>
              </div>
              <p className="registration-department">{registration.department}</p>
              <p className="registration-date">
                <Clock className="icon-xs" />
                {new Date(registration.submittedDate).toLocaleDateString()}
              </p>
            </div>
            <div className="registration-actions">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => onReviewRegistration(true)}
              >
                Review
              </Button>
            </div>
          </div>
        ))}
        
        {registrations.length === 0 && (
          <p className="empty-state">No pending registrations</p>
        )}
      </div>
    </Card>
  );
}

export default PendingRegistrations;