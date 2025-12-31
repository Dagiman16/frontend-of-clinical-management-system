import { Card } from '@/components/ui/card';
import { Users, Activity, Building2, TrendingUp } from 'lucide-react';
import { DashboardStats } from '../types';

interface StatsGridProps {
  stats: DashboardStats;
}

function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="stats-grid">
      <Card className="stat-card">
        <div className="stat-content">
          <div className="stat-icon-container blue">
            <Users className="stat-icon" />
          </div>
          <div>
            <p className="stat-label">Total Staff</p>
            <p className="stat-value">{stats.totalStaff}</p>
            <p className="stat-change positive">+5 this month</p>
          </div>
        </div>
      </Card>
      
      <Card className="stat-card">
        <div className="stat-content">
          <div className="stat-icon-container green">
            <Activity className="stat-icon" />
          </div>
          <div>
            <p className="stat-label">Patients Today</p>
            <p className="stat-value">{stats.totalPatientsToday}</p>
            <p className="stat-change positive">+12% vs yesterday</p>
          </div>
        </div>
      </Card>
      
      <Card className="stat-card">
        <div className="stat-content">
          <div className="stat-icon-container orange">
            <Building2 className="stat-icon" />
          </div>
          <div>
            <p className="stat-label">Active Departments</p>
            <p className="stat-value">{stats.activeDepartments}</p>
            <p className="stat-change neutral">of 6 total</p>
          </div>
        </div>
      </Card>
      
      <Card className="stat-card">
        <div className="stat-content">
          <div className="stat-icon-container purple">
            <TrendingUp className="stat-icon" />
          </div>
          <div>
            <p className="stat-label">Avg Occupancy</p>
            <p className="stat-value">{stats.avgOccupancy}%</p>
            <p className="stat-change positive">+3% this week</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default StatsGrid;