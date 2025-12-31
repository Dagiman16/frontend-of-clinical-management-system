import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StaffMember } from '../types';

interface StaffListProps {
  staff: StaffMember[];
}

function StaffList({ staff }: StaffListProps) {
  
  const getStaffStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'status-badge-active';
      case 'On Leave': return 'status-badge-on-leave';
      case 'Inactive': return 'status-badge-inactive';
      default: return 'status-badge-active';
    }
  };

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
        <h3 className="card-title">Recent Staff</h3>
        <Button size="sm" variant="outline">View All</Button>
      </div>
      
      <div className="staff-list">
        {staff.slice(0, 5).map((staffMember) => (
          <div key={staffMember.id} className="staff-item">
            <div className="staff-info">
              <div className="staff-header">
                <span className="staff-name">{staffMember.name}</span>
                <Badge className={getStaffStatusColor(staffMember.status)}>
                  {staffMember.status}
                </Badge>
              </div>
              <div className="staff-details">
                <Badge className={getRoleColor(staffMember.role)} variant="outline">
                  {staffMember.role}
                </Badge>
                <span className="staff-department">{staffMember.department}</span>
              </div>
              {staffMember.patientsToday !== undefined && (
                <p className="staff-patients">
                  {staffMember.patientsToday} patients today
                </p>
              )}
            </div>
          </div>
        ))}
        
        {staff.length === 0 && (
          <p className="empty-state">No staff members found</p>
        )}
      </div>
    </Card>
  );
}

export default StaffList;