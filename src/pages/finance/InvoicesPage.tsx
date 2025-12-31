import React, { useState, useEffect } from 'react';
import { mockApi } from '@/lib/mockData';
import {
  FileText,
  DollarSign,
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Trash2,
  Download,
  Send,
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

interface Invoice {
  id: string;
  invoiceNumber: string;
  patientName: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  issueDate: string;
  dueDate: string;
  services: string[];
}

const InvoicesPage: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = async () => {
    try {
      setLoading(true);
      // Mock invoices data
      setInvoices([
        {
          id: '1',
          invoiceNumber: 'INV-001',
          patientName: 'John Smith',
          amount: 450.00,
          status: 'paid',
          issueDate: '2024-01-10',
          dueDate: '2024-01-25',
          services: ['Consultation', 'Lab Tests']
        },
        {
          id: '2',
          invoiceNumber: 'INV-002',
          patientName: 'Sarah Johnson',
          amount: 1250.00,
          status: 'sent',
          issueDate: '2024-01-12',
          dueDate: '2024-01-27',
          services: ['Surgery', 'Anesthesia']
        },
        // Add more mock data as needed
      ]);
    } catch (error) {
      console.error('Error loading invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="invoices-page">
      <div className="page-header">
        <h1 className="page-title">📄 Invoices Management</h1>
        <p className="page-subtitle">Create, send, and track patient invoices</p>
      </div>
      {/* Add invoice management interface here */}
    </div>
  );
};

export default InvoicesPage;