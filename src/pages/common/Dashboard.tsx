import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Users, Calendar, Clock, Activity, 
  Stethoscope, Heart, UserCheck, Bell,
  TrendingUp, ArrowRight, Plus, Eye
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { mockApi } from '@/lib/mockData';

interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  activeStaff: number;
  pendingTasks: number;
}

interface RecentActivity {
  id: string;
  type: 'appointment' | 'patient' | 'task';
  title: string;
  time: string;
  status: 'completed' | 'pending' | 'urgent';
}

const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    todayAppointments: 0,
    activeStaff: 0,
    pendingTasks: 0,
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: '1',
      type: 'appointment',
      title: 'Consultation with Dr. Smith',
      time: '10:30 AM',
      status: 'pending'
    },
    {
      id: '2',
      type: 'patient',
      title: 'New patient registration - John Doe',
      time: '9:45 AM',
      status: 'completed'
    },
    {
      id: '3',
      type: 'task',
      title: 'Lab results review required',
      time: '9:15 AM',
      status: 'urgent'
    },
  ]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load stats based on user role
      const patients = await mockApi.patients.getAll();
      const appointments = await mockApi.appointments.getAll();
      const doctors = await mockApi.doctors.getAll();
      const nurses = await mockApi.nurses.getAll();

      setStats({
        totalPatients: patients.length,
        todayAppointments: appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length,
        activeStaff: doctors.length + nurses.length,
        pendingTasks: Math.floor(Math.random() * 10) + 5, // Mock pending tasks
      });
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const getRoleBasedGreeting = () => {
    const hour = new Date().getHours();
    const timeGreeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
    
    switch (user?.role) {
      case 'Doctor':
        return `${timeGreeting}, Dr. ${user.name?.split(' ')[1] || user.name}`;
      case 'Nurse':
        return `${timeGreeting}, Nurse ${user.name?.split(' ')[1] || user.name}`;
      case 'Receptionist':
        return `${timeGreeting}, ${user.name}`;
      default:
        return `${timeGreeting}, ${user?.name}`;
    }
  };

  const getRoleBasedQuickActions = () => {
    switch (user?.role) {
      case 'Doctor':
        return [
          { title: 'View Patients', icon: Users, color: 'blue', path: '/patients' },
          { title: 'Today\'s Schedule', icon: Calendar, color: 'green', path: '/appointments' },
          { title: 'Lab Results', icon: Activity, color: 'purple', path: '/laboratory' },
        ];
      case 'Nurse':
        return [
          { title: 'Patient Care', icon: Heart, color: 'red', path: '/patients' },
          { title: 'Medication', icon: Plus, color: 'blue', path: '/pharmacy' },
          { title: 'Room Status', icon: Eye, color: 'green', path: '/rooms' },
        ];
      case 'Receptionist':
        return [
          { title: 'Appointments', icon: Calendar, color: 'blue', path: '/appointments' },
          { title: 'Patient Registration', icon: UserCheck, color: 'green', path: '/patients' },
          { title: 'Billing', icon: TrendingUp, color: 'purple', path: '/billing' },
        ];
      default:
        return [
          { title: 'Patients', icon: Users, color: 'blue', path: '/patients' },
          { title: 'Appointments', icon: Calendar, color: 'green', path: '/appointments' },
          { title: 'Reports', icon: TrendingUp, color: 'purple', path: '/reports' },
        ];
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {getRoleBasedGreeting()}
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome to your dashboard. Here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {user?.role}
          </Badge>
          <Button variant="outline" size="sm">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Patients</p>
              <h3 className="text-2xl font-bold text-foreground">{stats.totalPatients}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Today's Appointments</p>
              <h3 className="text-2xl font-bold text-foreground">{stats.todayAppointments}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Staff</p>
              <h3 className="text-2xl font-bold text-foreground">{stats.activeStaff}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pending Tasks</p>
              <h3 className="text-2xl font-bold text-foreground">{stats.pendingTasks}</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {getRoleBasedQuickActions().map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-16 flex-col gap-2 hover:shadow-md transition-shadow"
              onClick={() => toast.info(`Navigating to ${action.title}`)}
            >
              <action.icon className="w-5 h-5" />
              <span className="text-sm">{action.title}</span>
            </Button>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className={`w-2 h-2 rounded-full ${
                  activity.status === 'completed' ? 'bg-green-500' :
                  activity.status === 'urgent' ? 'bg-red-500' :
                  'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.title}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
                <Badge 
                  variant={activity.status === 'urgent' ? 'destructive' : 'outline'}
                  className="text-xs"
                >
                  {activity.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's Schedule */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>
            <Button variant="ghost" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Morning Rounds</p>
                <p className="text-xs text-muted-foreground">9:00 AM - 11:00 AM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Patient Consultations</p>
                <p className="text-xs text-muted-foreground">2:00 PM - 5:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-border">
              <Activity className="w-4 h-4 text-muted-foreground" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Lab Review</p>
                <p className="text-xs text-muted-foreground">5:30 PM - 6:00 PM</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;