import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { FileText, Users, Activity, TrendingUp, BarChart3 } from 'lucide-react';
import { DashboardStats, Department, StaffMember } from '../types';

interface ReportsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  stats: DashboardStats;
  departments: Department[];
  staff: StaffMember[];
}

function ReportsDialog({ open, onOpenChange, stats, departments, staff }: ReportsDialogProps) {
  // Find most active department
  const mostActivedept = departments.reduce((prev, current) => 
    (prev.patientsToday > current.patientsToday) ? prev : current
  );

  // Find highest occupancy department
  const highestOccupancyDept = departments.reduce((prev, current) => 
    (prev.occupancy > current.occupancy) ? prev : current
  );

  const activeStaffCount = staff.filter(s => s.status === 'Active').length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-content" style={{ maxWidth: '48rem' }}>
        <DialogHeader>
          <DialogTitle>Hospital Reports & Statistics</DialogTitle>
          <DialogDescription>
            View comprehensive reports and analytics for your hospital
          </DialogDescription>
        </DialogHeader>
        
        <div className="reports-content">
          <div className="reports-grid">
            <Card className="report-card">
              <div className="report-header">
                <FileText className="icon-sm" />
                <h4>Department Performance</h4>
              </div>
              <div className="report-stats">
                <div className="report-stat">
                  <span className="stat-label">Most Active</span>
                  <span className="stat-value">{mostActivedept.name}</span>
                </div>
                <div className="report-stat">
                  <span className="stat-label">Highest Occupancy</span>
                  <span className="stat-value">{highestOccupancyDept.name} ({highestOccupancyDept.occupancy}%)</span>
                </div>
              </div>
            </Card>
            
            <Card className="report-card">
              <div className="report-header">
                <Users className="icon-sm" />
                <h4>Staff Analytics</h4>
              </div>
              <div className="report-stats">
                <div className="report-stat">
                  <span className="stat-label">Total Staff</span>
                  <span className="stat-value">{stats.totalStaff}</span>
                </div>
                <div className="report-stat">
                  <span className="stat-label">Active Today</span>
                  <span className="stat-value">{activeStaffCount}</span>
                </div>
              </div>
            </Card>
            
            <Card className="report-card">
              <div className="report-header">
                <Activity className="icon-sm" />
                <h4>Patient Flow</h4>
              </div>
              <div className="report-stats">
                <div className="report-stat">
                  <span className="stat-label">Today's Patients</span>
                  <span className="stat-value">{stats.totalPatientsToday}</span>
                </div>
                <div className="report-stat">
                  <span className="stat-label">Avg. Occupancy</span>
                  <span className="stat-value">{stats.avgOccupancy}%</span>
                </div>
              </div>
            </Card>
            
            <Card className="report-card">
              <div className="report-header">
                <TrendingUp className="icon-sm" />
                <h4>Growth Metrics</h4>
              </div>
              <div className="report-stats">
                <div className="report-stat">
                  <span className="stat-label">New Staff (Month)</span>
                  <span className="stat-value">+8</span>
                </div>
                <div className="report-stat">
                  <span className="stat-label">Patient Growth</span>
                  <span className="stat-value">+12%</span>
                </div>
              </div>
            </Card>
          </div>
          
          <div className="report-actions">
            <Button variant="outline">
              <FileText className="icon-sm mr-2" />
              Export Monthly Report
            </Button>
            <Button variant="outline">
              <BarChart3 className="icon-sm mr-2" />
              View Detailed Analytics
            </Button>
          </div>
        </div>
        
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ReportsDialog;