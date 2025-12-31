import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  TestTube,
  Clock,
  CheckCircle,
  AlertTriangle,
  Activity,
  Settings,
  TrendingUp,
  RefreshCw,
  Microscope,
  FlaskConical,
  Timer,
  AlertCircle
} from 'lucide-react';
import PendingTests from './PendingTests';
import CompletedTests from './CompletedTests';
import UrgentTests from './UrgentTests';
import EquipmentStatus from './EquipmentStatus';
import { useLabData } from '../hooks/useLabData';

const LabOverview: React.FC = () => {
  const { dashboardData, isLoading, refreshData } = useLabData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading laboratory dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Tests</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.pendingTests}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {dashboardData.todayStats.pendingCollection} awaiting collection
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <TestTube className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.inProgressTests}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Activity className="w-3 h-3 inline mr-1" />
                  Currently processing
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <FlaskConical className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed Today</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.completedTests}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  Avg: {dashboardData.todayStats.averageProcessingTime}
                </p>
              </div>
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Urgent Tests</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.urgentTests}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  {dashboardData.criticalResults} critical results
                </p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Tests */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <TestTube className="w-5 h-5 text-orange-500" />
                Pending Tests
              </CardTitle>
              <CardDescription>
                Tests awaiting processing
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4">
            <PendingTests testRequests={dashboardData.testRequests.filter(t => t.status === 'Pending').slice(0, 4)} />
            {dashboardData.testRequests.filter(t => t.status === 'Pending').length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Pending ({dashboardData.testRequests.filter(t => t.status === 'Pending').length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Urgent Tests */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Urgent Tests
              </CardTitle>
              <CardDescription>
                High priority and STAT tests
              </CardDescription>
            </div>
            <Badge variant="destructive" className="bg-red-100 text-red-800">
              {dashboardData.testRequests.filter(t => t.priority === 'Urgent' || t.priority === 'STAT').length} urgent
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <UrgentTests testRequests={dashboardData.testRequests.filter(t => t.priority === 'Urgent' || t.priority === 'STAT').slice(0, 3)} />
            {dashboardData.testRequests.filter(t => t.priority === 'Urgent' || t.priority === 'STAT').length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Urgent ({dashboardData.testRequests.filter(t => t.priority === 'Urgent' || t.priority === 'STAT').length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Completed Tests */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Recent Completions
              </CardTitle>
              <CardDescription>
                Recently completed test results
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              {dashboardData.testResults.length} results
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <CompletedTests testResults={dashboardData.testResults.slice(0, 3)} />
            {dashboardData.testResults.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Results ({dashboardData.testResults.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Equipment Status */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Microscope className="w-5 h-5 text-blue-500" />
                Equipment Status
              </CardTitle>
              <CardDescription>
                Laboratory equipment monitoring
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Badge variant="secondary" className="text-xs">
                {dashboardData.equipment.filter(e => e.status === 'Available').length} available
              </Badge>
              {dashboardData.equipmentIssues > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {dashboardData.equipmentIssues} issues
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <EquipmentStatus equipment={dashboardData.equipment.slice(0, 4)} />
            {dashboardData.equipment.length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Equipment ({dashboardData.equipment.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Today's Statistics */}
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="w-5 h-5 text-blue-500" />
            Today's Laboratory Activity
          </CardTitle>
          <CardDescription>
            Laboratory performance metrics and statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {dashboardData.todayStats.totalRequests}
              </div>
              <div className="text-sm text-muted-foreground">Total Requests</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {dashboardData.todayStats.completedToday}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
              <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {dashboardData.todayStats.pendingCollection}
              </div>
              <div className="text-sm text-muted-foreground">Pending Collection</div>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {dashboardData.todayStats.criticalResults}
              </div>
              <div className="text-sm text-muted-foreground">Critical Results</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {dashboardData.todayStats.equipmentUtilization}
              </div>
              <div className="text-sm text-muted-foreground">Equipment Usage</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LabOverview;