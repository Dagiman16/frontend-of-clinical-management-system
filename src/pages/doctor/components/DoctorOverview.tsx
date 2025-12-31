import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Clock,
  Users,
  TestTube,
  Pill,
  Activity,
  Plus,
  RefreshCw,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import TodaysAppointments from './TodaysAppointments';
import PatientQueue from './PatientQueue';
import LabResults from './LabResults';
import QuickActions from './QuickActions';
import { useDoctorData } from '../hooks/useDoctorData';

const DoctorOverview: React.FC = () => {
  const { dashboardData, isLoading, refreshData } = useDoctorData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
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
                  +2 from yesterday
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
                <p className="text-sm font-medium text-muted-foreground">Patients in Queue</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.patientsInQueue}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  Avg wait: 15 min
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <Users className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Lab Results</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.pendingLabResults}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  2 critical
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <TestTube className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Prescriptions</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.activePrescriptions}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <CheckCircle className="w-3 h-3 inline mr-1" />
                  18 dispensed
                </p>
              </div>
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Pill className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-blue-500" />
                Today's Schedule
              </CardTitle>
              <CardDescription>
                Your appointments for today
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4">
            <TodaysAppointments appointments={dashboardData.appointments.slice(0, 4)} />
            {dashboardData.appointments.length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Appointments ({dashboardData.appointments.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Patient Queue */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="w-5 h-5 text-green-500" />
                Current Queue
              </CardTitle>
              <CardDescription>
                Patients waiting to be seen
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {dashboardData.patientsInQueue} waiting
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <PatientQueue queue={dashboardData.patientQueue.slice(0, 3)} />
            {dashboardData.patientQueue.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View Full Queue ({dashboardData.patientQueue.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Lab Results */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TestTube className="w-5 h-5 text-orange-500" />
                Recent Lab Results
              </CardTitle>
              <CardDescription>
                Latest test results requiring attention
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Badge variant="destructive" className="text-xs">2 Critical</Badge>
              <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800">3 Abnormal</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <LabResults results={dashboardData.labResults.slice(0, 3)} />
            {dashboardData.labResults.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Results ({dashboardData.labResults.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Plus className="w-5 h-5 text-purple-500" />
              Quick Actions
            </CardTitle>
            <CardDescription>
              Common clinical tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>

      {/* Activity Summary */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="w-5 h-5 text-blue-500" />
            Today's Activity Summary
          </CardTitle>
          <CardDescription>
            Your clinical activity overview
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">8</div>
              <div className="text-sm text-muted-foreground">Patients Seen</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">12</div>
              <div className="text-sm text-muted-foreground">Prescriptions Written</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">6</div>
              <div className="text-sm text-muted-foreground">Lab Tests Ordered</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">4</div>
              <div className="text-sm text-muted-foreground">Follow-ups Scheduled</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorOverview;