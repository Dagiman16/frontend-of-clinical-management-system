import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Users,
  UserCheck,
  Clock,
  UserPlus,
  Shield,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Phone,
  CreditCard
} from 'lucide-react';
import TodayAppointments from './TodayAppointments';
import PatientCheckIn from './PatientCheckIn';
import QuickActions from './QuickActions';
import InsuranceVerification from './InsuranceVerification';
import { useReceptionData } from '../hooks/useReceptionData';

const ReceptionistOverview: React.FC = () => {
  const { dashboardData, isLoading, refreshData } = useReceptionData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading reception dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Today's Appointments</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.todayAppointments}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  {dashboardData.todayStats.totalCompleted} completed
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Checked In</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.checkedInPatients}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  Avg wait: {dashboardData.todayStats.averageWaitTime}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <UserCheck className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Waiting Patients</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.waitingPatients}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <AlertCircle className="w-3 h-3 inline mr-1" />
                  Need attention
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">New Registrations</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.newRegistrations}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <UserPlus className="w-3 h-3 inline mr-1" />
                  Today's new patients
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <UserPlus className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-blue-500" />
                Today's Schedule
              </CardTitle>
              <CardDescription>
                Appointments scheduled for today
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4">
            <TodayAppointments appointments={dashboardData.appointments.slice(0, 4)} />
            {dashboardData.appointments.length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Appointments ({dashboardData.appointments.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Patient Check-In */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <UserCheck className="w-5 h-5 text-green-500" />
                Patient Check-In
              </CardTitle>
              <CardDescription>
                Patients waiting and in progress
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {dashboardData.waitingPatients} waiting
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <PatientCheckIn checkInOuts={dashboardData.checkInOuts.slice(0, 3)} />
            {dashboardData.checkInOuts.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Check-ins ({dashboardData.checkInOuts.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Insurance Verification */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="w-5 h-5 text-purple-500" />
                Insurance Verification
              </CardTitle>
              <CardDescription>
                Pending insurance verifications
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Badge variant="destructive" className="text-xs">
                {dashboardData.insuranceVerifications} pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <InsuranceVerification 
              appointments={dashboardData.appointments.filter(a => !a.insuranceVerified).slice(0, 3)} 
            />
            {dashboardData.appointments.filter(a => !a.insuranceVerified).length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Pending ({dashboardData.appointments.filter(a => !a.insuranceVerified).length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Phone className="w-5 h-5 text-blue-500" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common reception tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>

      {/* Today's Statistics */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            Today's Activity Summary
          </CardTitle>
          <CardDescription>
            Reception desk performance overview
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {dashboardData.todayStats.totalScheduled}
              </div>
              <div className="text-sm text-muted-foreground">Total Scheduled</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {dashboardData.todayStats.totalCheckedIn}
              </div>
              <div className="text-sm text-muted-foreground">Checked In</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {dashboardData.todayStats.totalCompleted}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {dashboardData.todayStats.totalCancelled}
              </div>
              <div className="text-sm text-muted-foreground">Cancelled</div>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {dashboardData.todayStats.totalNoShows}
              </div>
              <div className="text-sm text-muted-foreground">No Shows</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReceptionistOverview;