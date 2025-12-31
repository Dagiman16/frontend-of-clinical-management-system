import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Pill,
  FileText,
  CheckCircle,
  AlertTriangle,
  Package,
  TrendingUp,
  RefreshCw,
  Clock,
  DollarSign,
  Calendar,
  ShoppingCart
} from 'lucide-react';
import PendingPrescriptions from './PendingPrescriptions';
import DrugInventory from './DrugInventory';
import ExpiryAlerts from './ExpiryAlerts';
import LowStockAlerts from './LowStockAlerts';
import { usePharmacyData } from '../hooks/usePharmacyData';

const PharmacyOverview: React.FC = () => {
  const { dashboardData, isLoading, refreshData } = usePharmacyData();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading pharmacy dashboard...</p>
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
                <p className="text-sm font-medium text-muted-foreground">Pending Prescriptions</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.pendingPrescriptions}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Clock className="w-3 h-3 inline mr-1" />
                  Avg: {dashboardData.todayStats.averageProcessingTime}
                </p>
              </div>
              <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
                <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Dispensed Today</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.dispensedToday}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 inline mr-1" />
                  Revenue: ${dashboardData.todayStats.totalRevenue.toFixed(2)}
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
                <p className="text-sm font-medium text-muted-foreground">Low Stock Items</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.lowStockItems}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <AlertTriangle className="w-3 h-3 inline mr-1" />
                  Need reordering
                </p>
              </div>
              <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                <Package className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expiring Drugs</p>
                <p className="text-2xl font-bold text-foreground">{dashboardData.expiringDrugs}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  <Calendar className="w-3 h-3 inline mr-1" />
                  Next 60 days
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
        {/* Pending Prescriptions */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <FileText className="w-5 h-5 text-orange-500" />
                Pending Prescriptions
              </CardTitle>
              <CardDescription>
                Prescriptions awaiting verification
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4">
            <PendingPrescriptions prescriptions={dashboardData.prescriptions.filter(p => p.status === 'Pending' || p.status === 'Needs Clarification').slice(0, 3)} />
            {dashboardData.prescriptions.filter(p => p.status === 'Pending' || p.status === 'Needs Clarification').length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Pending ({dashboardData.prescriptions.filter(p => p.status === 'Pending' || p.status === 'Needs Clarification').length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Low Stock Alerts */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Package className="w-5 h-5 text-red-500" />
                Low Stock Alerts
              </CardTitle>
              <CardDescription>
                Items requiring reorder
              </CardDescription>
            </div>
            <Badge variant="destructive" className="bg-red-100 text-red-800">
              {dashboardData.lowStockAlerts.length} alerts
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <LowStockAlerts alerts={dashboardData.lowStockAlerts.slice(0, 3)} />
            {dashboardData.lowStockAlerts.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Alerts ({dashboardData.lowStockAlerts.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Expiry Alerts */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="w-5 h-5 text-purple-500" />
                Expiry Alerts
              </CardTitle>
              <CardDescription>
                Drugs nearing expiration
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              {dashboardData.expiryAlerts.length} items
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <ExpiryAlerts alerts={dashboardData.expiryAlerts.slice(0, 3)} />
            {dashboardData.expiryAlerts.length > 3 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Expiring ({dashboardData.expiryAlerts.length})
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Drug Inventory Summary */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Pill className="w-5 h-5 text-blue-500" />
                Drug Inventory
              </CardTitle>
              <CardDescription>
                Current stock overview
              </CardDescription>
            </div>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              {dashboardData.totalDrugs} items
            </Badge>
          </CardHeader>
          <CardContent className="pt-4">
            <DrugInventory drugs={dashboardData.drugs.slice(0, 4)} />
            {dashboardData.drugs.length > 4 && (
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View Full Inventory ({dashboardData.drugs.length})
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
            <DollarSign className="w-5 h-5 text-blue-500" />
            Today's Pharmacy Activity
          </CardTitle>
          <CardDescription>
            Pharmacy performance metrics and statistics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {dashboardData.todayStats.totalPrescriptions}
              </div>
              <div className="text-sm text-muted-foreground">Total Prescriptions</div>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {dashboardData.todayStats.dispensedPrescriptions}
              </div>
              <div className="text-sm text-muted-foreground">Dispensed</div>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-950 rounded-lg">
              <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                {dashboardData.todayStats.rejectedPrescriptions}
              </div>
              <div className="text-sm text-muted-foreground">Rejected</div>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                ${dashboardData.todayStats.totalRevenue.toFixed(0)}
              </div>
              <div className="text-sm text-muted-foreground">Revenue</div>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950 rounded-lg">
              <div className="text-lg font-bold text-orange-600 dark:text-orange-400">
                {dashboardData.todayStats.mostDispensedDrug}
              </div>
              <div className="text-sm text-muted-foreground">Most Dispensed</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PharmacyOverview;