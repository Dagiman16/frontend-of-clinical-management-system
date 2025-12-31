import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Heart, Eye } from 'lucide-react';
import { Department } from '../types';

interface DepartmentsListProps {
  departments: Department[];
  selectedDepartment: string;
  onDepartmentChange: (value: string) => void;
  searchQuery: string;
}

function DepartmentsList({ 
  departments, 
  selectedDepartment, 
  onDepartmentChange,
  searchQuery 
}: DepartmentsListProps) {
  
  const getDepartmentStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'status-badge-active';
      case 'Maintenance': return 'status-badge-maintenance';
      case 'Closed': return 'status-badge-closed';
      default: return 'status-badge-active';
    }
  };

  const filteredDepartments = departments.filter(dept => {
    const matchesSearch = dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dept.head.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedDepartment === 'all' || 
                         (selectedDepartment === 'active' && dept.status === 'Active') ||
                         (selectedDepartment === 'maintenance' && dept.status === 'Maintenance');
    return matchesSearch && matchesFilter;
  });

  return (
    <Card className="content-card">
      <div className="card-header">
        <h3 className="card-title">Departments</h3>
        <div className="card-actions">
          <Select value={selectedDepartment} onValueChange={onDepartmentChange}>
            <SelectTrigger className="department-filter">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="active">Active Only</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="departments-list">
        {filteredDepartments.map((dept) => (
          <div key={dept.id} className="department-item">
            <div className="department-info">
              <div className="department-header">
                <h4 className="department-name">{dept.name}</h4>
                <Badge className={getDepartmentStatusColor(dept.status)}>
                  {dept.status}
                </Badge>
              </div>
              <p className="department-head">Head: {dept.head}</p>
              <div className="department-stats">
                <span className="stat-item">
                  <Users className="icon-xs" />
                  {dept.staffCount} staff
                </span>
                <span className="stat-item">
                  <Heart className="icon-xs" />
                  {dept.patientsToday} patients today
                </span>
              </div>
              <div className="occupancy-bar">
                <div className="occupancy-label">
                  Occupancy: {dept.occupancy}%
                </div>
                <div className="occupancy-progress">
                  <div 
                    className="occupancy-fill"
                    style={{ width: `${dept.occupancy}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <Button size="sm" variant="ghost">
              <Eye className="icon-xs" />
            </Button>
          </div>
        ))}
        
        {filteredDepartments.length === 0 && (
          <p className="empty-state">No departments found matching your criteria</p>
        )}
      </div>
    </Card>
  );
}

export default DepartmentsList;