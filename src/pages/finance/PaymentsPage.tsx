import React, { useState, useEffect } from 'react';
import { mockApi } from '@/lib/mockData';
import {
  CreditCard,
  DollarSign,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import './FinancePages.css';

interface Payment {
  id: string;
  patientName: string;
  amount: number;
  method: 'cash' | 'card' | 'insurance' | 'bank_transfer';
  status: 'completed' | 'pending' | 'failed';
  date: string;
  invoiceId: string;
  description: string;
}

const PaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      // Mock payments data
      setPayments([
        {
          id: '1',
          patientName: 'John Smith',
          amount: 450.00,
          method: 'card',
          status: 'completed',
          date: '2024-01-15',
          invoiceId: 'INV-001',
          description: 'Consultation Payment'
        },
        {
          id: '2',
          patientName: 'Sarah Johnson',
          amount: 1250.00,
          method: 'insurance',
          status: 'pending',
          date: '2024-01-14',
          invoiceId: 'INV-002',
          description: 'Surgery Payment'
        },
        // Add more mock data as needed
      ]);
    } catch (error) {
      console.error('Error loading payments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payments-page">
      <div className="page-header">
        <h1 className="page-title">💳 Payments Management</h1>
        <p className="page-subtitle">Track and manage all payment transactions</p>
      </div>
      {/* Add payment management interface here */}
    </div>
  );
};

export default PaymentsPage;