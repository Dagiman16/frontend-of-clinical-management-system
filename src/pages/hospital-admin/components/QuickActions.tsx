import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, UserPlus, BarChart3, UserCheck } from 'lucide-react';

interface QuickActionsProps {
  onAddDepartment: () => void;
  onAddStaff: () => void;
  onViewReports: () => void;
  onViewRegistrations: () => void;
  pendingCount: number;
}

function QuickActions({
  onAddDepartment,
  onAddStaff,
  onViewReports,
  onViewRegistrations,
  pendingCount
}: QuickActionsProps) {
  return (
    <div className="quick-actions-section">
      <h2 className="section-title">Quick Actions</h2>
      <div className="quick-actions-grid">
        <Button 
          className="quick-action-button blue"
          onClick={onAddDepartment}
        >
          <Building2 className="icon-sm" />
          Manage Departments
        </Button>
        
        <Button 
          className="quick-action-button green"
          onClick={onAddStaff}
        >
          <UserPlus className="icon-sm" />
          Add Staff
        </Button>
        
        <Button 
          className="quick-action-button orange"
          onClick={onViewReports}
        >
          <BarChart3 className="icon-sm" />
          View Reports
        </Button>
        
        <Button 
          className="quick-action-button purple"
          onClick={onViewRegistrations}
        >
          <UserCheck className="icon-sm" />
          Approve Registrations
          {pendingCount > 0 && (
            <Badge className="action-badge">{pendingCount}</Badge>
          )}
        </Button>
      </div>
    </div>
  );
}

export default QuickActions;