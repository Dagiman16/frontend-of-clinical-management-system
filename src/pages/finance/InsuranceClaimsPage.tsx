import React, { useState, useEffect } from 'react';
import {
  Receipt,
  Shield,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import './FinancePages.css';

interface InsuranceClaim {
  id: string;
  claimNumber: string;
  patientName: string;
  insuranceProvider: string;
  amount: number;
  status: 'submitted' | 'processing' | 'approved' | 'denied' | 'paid';
  submissionDate: string;
  services: string[];
}

const InsuranceClaimsPage: React.FC = () => {
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadClaims();
  }, []);

  const loadClaims = async () => {
    try {
      setLoading(true);
      // Mock claims data
      setClaims([
        {
          id: '1',
          claimNumber: 'CLM-001',
          patientName: 'John Smith',
          insuranceProvider: 'Blue Cross',
          amount: 1250.00,
          status: 'approved',
          submissionDate: '2024-01-10',
          services: ['Surgery', 'Anesthesia']
        },
        {
          id: '2',
          claimNumber: 'CLM-002',
          patientName: 'Sarah Johnson',
          insuranceProvider: 'Aetna',
          amount: 680.00,
          status: 'processing',
          submissionDate: '2024-01-12',
          services: ['Lab Tests', 'Consultation']
        },
        // Add more mock data as needed
      ]);
    } catch (error) {
      console.error('Error loading claims:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>;
      case 'denied':
        return <Badge className="bg-red-100 text-red-800">Denied</Badge>;
      case 'paid':
        return <Badge className="bg-purple-100 text-purple-800">Paid</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Submitted</Badge>;
    }
  };

  return (
    <div className="insurance-claims-page">
      <div className="page-header">
        <h1 className="page-title">🛡️ Insurance Claims</h1>
        <p className="page-subtitle">Manage and track insurance claim submissions</p>
      </div>
      {/* Add insurance claims management interface here */}
    </div>
  );
};

export default InsuranceClaimsPage;