import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  PieChart,
  TrendingUp,
  DollarSign,
  Download,
  Calendar,
  FileText,
  Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import './FinancePages.css';

const FinancialReportsPage: React.FC = () => {
  const [reportType, setReportType] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1 className="page-title">📊 Financial Reports</h1>
        <p className="page-subtitle">Generate comprehensive financial reports and analytics</p>
      </div>

      <div className="reports-grid">
        <Card className="report-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Revenue Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Detailed breakdown of revenue by service, department, and time period
            </p>
            <Button className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Generate Revenue Report
            </Button>
          </CardContent>
        </Card>

        <Card className="report-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-green-600" />
              Payment Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Payment methods, collection rates, and outstanding balances
            </p>
            <Button className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Generate Payment Report
            </Button>
          </CardContent>
        </Card>

        <Card className="report-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-600" />
              Insurance Claims
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Claims processing status, approvals, and reimbursements
            </p>
            <Button className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Generate Claims Report
            </Button>
          </CardContent>
        </Card>

        <Card className="report-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-600" />
              Financial Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Monthly and yearly financial trends and forecasting
            </p>
            <Button className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Generate Trends Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FinancialReportsPage;