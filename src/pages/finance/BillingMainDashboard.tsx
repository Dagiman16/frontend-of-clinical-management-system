import React, { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useSettingsStore } from '@/store/settings-store';
import { useNavigate } from 'react-router-dom';
import woldiaLogo from '@/assets/images/woldia_university_logo.jpg';
import {
  LayoutDashboard,
  Receipt,
  FileText,
  CreditCard,
  BarChart3,
  TrendingUp,
  AlertCircle,
  Settings as SettingsIcon,
  User,
  ChevronDown,
  Moon,
  Sun,
  Menu,
  X,
  Bell,
  MessageCircleQuestion,
  LogOut,
  Search,
  Plus,
  Download,
  Eye,
  Edit,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
  Calendar,
  PieChart,
  RefreshCw,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  Banknote,
  Wallet,
  CreditCard as CreditCardIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

type NavItem = 
  | 'Dashboard'
  | 'Billing Management'
  | 'Invoice Management'
  | 'Payment Processing'
  | 'Insurance Claims'
  | 'Financial Reports'
  | 'Pending Payments'
  | 'Daily Revenue'
  | 'Patient Accounts'
  | 'Settings'
  | 'Help & Support';

interface BillingStats {
  totalRevenue: number;
  pendingPayments: number;
  dailyRevenue: number;
  insuranceClaims: number;
  outstandingInvoices: number;
  collectionRate: number;
}

interface RecentTransaction {
  id: string;
  patientName: string;
  amount: number;
  type: 'payment' | 'invoice' | 'insurance';
  status: 'completed' | 'pending' | 'overdue';
  date: string;
  description: string;
  paymentMethod?: string;
}

interface PendingPayment {
  id: string;
  patientName: string;
  amount: number;
  dueDate: string;
  daysPastDue: number;
  type: 'consultation' | 'procedure' | 'medication' | 'lab';
  insuranceCovered: boolean;
}

const BillingMainDashboard: React.FC = () => {
  const [activeNav, setActiveNav] = useState<NavItem>('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const currentUser = useAuthStore((s) => s.user);
  const { theme, logoText, toggleTheme } = useSettingsStore();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  // Mock data with Ethiopian Birr
  const [stats] = useState<BillingStats>({
    totalRevenue: 2847500.75, // ETB 2,847,500.75
    pendingPayments: 456750.25, // ETB 456,750.25
    dailyRevenue: 125800.50, // ETB 125,800.50
    insuranceClaims: 234600.00, // ETB 234,600.00
    outstandingInvoices: 18,
    collectionRate: 89.2,
  });

  const [recentTransactions] = useState<RecentTransaction[]>([
    {
      id: '1',
      patientName: 'አበበ ተስፋዬ (Abebe Tesfaye)',
      amount: 2500.00,
      type: 'payment',
      status: 'completed',
      date: '2024-01-15',
      description: 'ምክር ክፍያ (Consultation Payment)',
      paymentMethod: 'Cash'
    },
    {
      id: '2',
      patientName: 'ሳራ ገብረማርያም (Sara Gebremariam)',
      amount: 15750.00,
      type: 'invoice',
      status: 'pending',
      date: '2024-01-14',
      description: 'ቀዶ ጥገና ሂሳብ (Surgery Invoice)',
      paymentMethod: 'Insurance'
    },
    {
      id: '3',
      patientName: 'ሚካኤል አለሙ (Michael Alemu)',
      amount: 4800.00,
      type: 'insurance',
      status: 'completed',
      date: '2024-01-13',
      description: 'የኢንሹራንስ ጥያቄ (Insurance Claim)',
      paymentMethod: 'CBE Birr'
    },
    {
      id: '4',
      patientName: 'ፋጢማ አህመድ (Fatima Ahmed)',
      amount: 1850.00,
      type: 'payment',
      status: 'overdue',
      date: '2024-01-10',
      description: 'የላብራቶሪ ምርመራ (Lab Tests)',
      paymentMethod: 'M-Birr'
    },
  ]);

  const [pendingPayments] = useState<PendingPayment[]>([
    {
      id: '1',
      patientName: 'ሮበርት ወልደ (Robert Wolde)',
      amount: 3200.00,
      dueDate: '2024-01-20',
      daysPastDue: 0,
      type: 'consultation',
      insuranceCovered: false
    },
    {
      id: '2',
      patientName: 'ሊዛ ታደሰ (Liza Tadesse)',
      amount: 18500.00,
      dueDate: '2024-01-18',
      daysPastDue: 2,
      type: 'procedure',
      insuranceCovered: true
    },
    {
      id: '3',
      patientName: 'ዳዊት መንግስቱ (Dawit Mengistu)',
      amount: 950.00,
      dueDate: '2024-01-15',
      daysPastDue: 5,
      type: 'medication',
      insuranceCovered: false
    },
  ]);

  const sidebarNav: {
    name: NavItem;
    icon: React.ReactNode;
    description?: string;
  }[] = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard className="w-4 h-4" />,
      description: 'Financial overview'
    },
    { 
      name: 'Billing Management', 
      icon: <Receipt className="w-4 h-4" />,
      description: 'Generate patient bills'
    },
    { 
      name: 'Invoice Management', 
      icon: <FileText className="w-4 h-4" />,
      description: 'Manage invoices'
    },
    { 
      name: 'Payment Processing', 
      icon: <CreditCard className="w-4 h-4" />,
      description: 'Process payments'
    },
    { 
      name: 'Insurance Claims', 
      icon: <Building2 className="w-4 h-4" />,
      description: 'Insurance processing'
    },
    { 
      name: 'Financial Reports', 
      icon: <BarChart3 className="w-4 h-4" />,
      description: 'Generate reports'
    },
    { 
      name: 'Pending Payments', 
      icon: <Clock className="w-4 h-4" />,
      description: 'Outstanding payments'
    },
    { 
      name: 'Daily Revenue', 
      icon: <TrendingUp className="w-4 h-4" />,
      description: 'Daily collections'
    },
    { 
      name: 'Patient Accounts', 
      icon: <Users className="w-4 h-4" />,
      description: 'Patient billing'
    },
    { 
      name: 'Settings', 
      icon: <SettingsIcon className="w-4 h-4" />,
      description: 'Billing settings'
    },
    { 
      name: 'Help & Support', 
      icon: <MessageCircleQuestion className="w-4 h-4" />,
      description: 'Billing help'
    }
  ];

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 border-green-200">ተጠናቅቋል (Completed)</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">በመጠባበቅ ላይ (Pending)</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 border-red-200">ዘግይቷል (Overdue)</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">{status}</Badge>;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'payment':
        return <Wallet className="w-4 h-4 text-green-600" />;
      case 'invoice':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'insurance':
        return <Building2 className="w-4 h-4 text-purple-600" />;
      default:
        return <Banknote className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return `ETB ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const renderContent = () => {
    switch (activeNav) {
      case 'Dashboard':
        return (
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    ጠቅላላ ገቢ (Total Revenue)
                  </CardTitle>
                  <Banknote className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-700">{formatCurrency(stats.totalRevenue)}</div>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +12.5% ከባለፈው ወር (from last month)
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    በመጠባበቅ ላይ (Pending Payments)
                  </CardTitle>
                  <Clock className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-700">{formatCurrency(stats.pendingPayments)}</div>
                  <p className="text-xs text-orange-600 flex items-center mt-1">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {stats.outstandingInvoices} ሂሳቦች (invoices)
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    የዛሬ ገቢ (Daily Revenue)
                  </CardTitle>
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-700">{formatCurrency(stats.dailyRevenue)}</div>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <ArrowUpRight className="w-3 h-3 mr-1" />
                    +8.2% ከትናንት (from yesterday)
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    የኢንሹራንስ ጥያቄዎች (Insurance Claims)
                  </CardTitle>
                  <Building2 className="h-4 w-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-700">{formatCurrency(stats.insuranceClaims)}</div>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    {stats.collectionRate}% የመሰብሰብ መጠን (collection rate)
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Main Content Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">አጠቃላይ እይታ (Overview)</TabsTrigger>
                <TabsTrigger value="transactions">ግብይቶች (Transactions)</TabsTrigger>
                <TabsTrigger value="pending">በመጠባበቅ ላይ (Pending)</TabsTrigger>
                <TabsTrigger value="reports">ሪፖርቶች (Reports)</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Collection Rate Progress */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <PieChart className="w-5 h-5 text-blue-600" />
                        የመሰብሰብ አፈጻጸም (Collection Performance)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>የመሰብሰብ መጠን (Collection Rate)</span>
                          <span className="font-medium">{stats.collectionRate}%</span>
                        </div>
                        <Progress value={stats.collectionRate} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          ዒላማ: 90% | አሁን: {stats.collectionRate}% (Target: 90% | Current: {stats.collectionRate}%)
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 text-green-600" />
                        ፈጣን እርምጃዎች (Quick Actions)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        <Button className="h-auto p-4 flex flex-col items-center gap-2">
                          <FileText className="w-5 h-5" />
                          <span className="text-xs">ሂሳብ ፍጠር (Create Invoice)</span>
                        </Button>
                        <Button className="h-auto p-4 flex flex-col items-center gap-2" variant="outline">
                          <CreditCard className="w-5 h-5" />
                          <span className="text-xs">ክፍያ መዝግብ (Record Payment)</span>
                        </Button>
                        <Button className="h-auto p-4 flex flex-col items-center gap-2" variant="outline">
                          <Building2 className="w-5 h-5" />
                          <span className="text-xs">ኢንሹራንስ ጥያቄ (Insurance Claim)</span>
                        </Button>
                        <Button className="h-auto p-4 flex flex-col items-center gap-2" variant="outline">
                          <BarChart3 className="w-5 h-5" />
                          <span className="text-xs">ሪፖርት ፍጠር (Generate Report)</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="transactions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <CardTitle>የቅርብ ጊዜ ግብይቶች (Recent Transactions)</CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input placeholder="ግብይቶችን ፈልግ... (Search transactions)" className="pl-8 w-64" />
                        </div>
                        <Select defaultValue="all">
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">ሁሉም (All)</SelectItem>
                            <SelectItem value="payment">ክፍያዎች (Payments)</SelectItem>
                            <SelectItem value="invoice">ሂሳቦች (Invoices)</SelectItem>
                            <SelectItem value="insurance">ኢንሹራንስ (Insurance)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentTransactions.map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-full bg-muted">
                              {getTransactionIcon(transaction.type)}
                            </div>
                            <div>
                              <p className="font-medium">{transaction.patientName}</p>
                              <p className="text-sm text-muted-foreground">{transaction.description}</p>
                              <p className="text-xs text-muted-foreground">
                                {transaction.paymentMethod} • {transaction.date}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium">{formatCurrency(transaction.amount)}</p>
                            {getStatusBadge(transaction.status)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pending" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-orange-600" />
                      በመጠባበቅ ላይ ያሉ ክፍያዎች (Pending Payments) ({pendingPayments.length})
                    </CardTitle>
                    <CardDescription>
                      ክትትል የሚያስፈልጋቸው ወይም ዘግይተው ያሉ ክፍያዎች (Payments requiring follow-up or overdue)
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {pendingPayments.map((payment) => (
                        <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-full bg-orange-100">
                              <Clock className="w-4 h-4 text-orange-600" />
                            </div>
                            <div>
                              <p className="font-medium">{payment.patientName}</p>
                              <p className="text-sm text-muted-foreground capitalize">{payment.type}</p>
                              <p className="text-xs text-muted-foreground">
                                የመጨረሻ ቀን: {payment.dueDate} (Due: {payment.dueDate})
                                {payment.insuranceCovered && " • ኢንሹራንስ ይሸፍናል (Insurance Covered)"}
                              </p>
                            </div>
                          </div>
                          <div className="text-right space-y-2">
                            <p className="font-medium">{formatCurrency(payment.amount)}</p>
                            {payment.daysPastDue > 0 ? (
                              <Badge className="bg-red-100 text-red-800 border-red-200">
                                {payment.daysPastDue} ቀናት ዘግይቷል (days overdue)
                              </Badge>
                            ) : (
                              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                                ቶሎ ይጠናል (Due soon)
                              </Badge>
                            )}
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                አስታዋሽ ላክ (Send Reminder)
                              </Button>
                              <Button size="sm">
                                ዝርዝር ይመልከቱ (View Details)
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>የገቢ ሪፖርት (Revenue Report)</CardTitle>
                      <CardDescription>ወርሃዊ የገቢ ክፍፍል (Monthly revenue breakdown)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <BarChart3 className="w-4 h-4 mr-2" />
                        የገቢ ሪፖርት ፍጠር (Generate Revenue Report)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>ያልተከፈሉ ሂሳቦች (Outstanding Invoices)</CardTitle>
                      <CardDescription>ያልተከፈሉ ሂሳቦች ማጠቃለያ (Unpaid invoices summary)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <FileText className="w-4 h-4 mr-2" />
                        የሂሳብ ሪፖርት ፍጠር (Generate Invoice Report)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>የኢንሹራንስ ጥያቄዎች (Insurance Claims)</CardTitle>
                      <CardDescription>የጥያቄዎች ሁኔታ እና ሂደት (Claims status and processing)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <Building2 className="w-4 h-4 mr-2" />
                        የጥያቄዎች ሪፖርት ፍጠር (Generate Claims Report)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>የክፍያ ትንተና (Payment Analytics)</CardTitle>
                      <CardDescription>የክፍያ አዝማሚያዎች እና ቅጦች (Payment trends and patterns)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <PieChart className="w-4 h-4 mr-2" />
                        የትንተና ሪፖርት ፍጠር (Generate Analytics Report)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>የወርሃዊ ማጠቃለያ (Monthly Summary)</CardTitle>
                      <CardDescription>ወርሃዊ የገንዘብ ማጠቃለያ (Monthly financial summary)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <Calendar className="w-4 h-4 mr-2" />
                        ወርሃዊ ሪፖርት ፍጠር (Generate Monthly Report)
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>የታክስ ሪፖርት (Tax Report)</CardTitle>
                      <CardDescription>የታክስ ማክበሪያ ሪፖርት (Tax compliance report)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className="w-full">
                        <Receipt className="w-4 h-4 mr-2" />
                        የታክስ ሪፖርት ፍጠር (Generate Tax Report)
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        );
      default:
        return (
          <div className="max-w-6xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">{activeNav}</h1>
              <p className="text-muted-foreground">This section is under development</p>
            </div>
            <div className="bg-card rounded-lg border p-6">
              <p className="text-muted-foreground">{activeNav} functionality coming soon...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="flex h-16 items-center px-4">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <img 
              src={woldiaLogo} 
              alt="Woldia University Logo" 
              className="h-8 w-8 rounded-full"
            />
            <h1 className="text-xl font-bold text-foreground">{logoText}</h1>
          </div>
          
          <div className="ml-auto flex items-center space-x-4">
            <span className="hidden sm:block text-sm text-muted-foreground">
              የሂሳብ እና የክፍያ ዳሽቦርድ (Billing & Finance Dashboard)
            </span>
            
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={currentUser?.profileImage} alt={currentUser?.name} />
                    <AvatarFallback>
                      {currentUser?.name?.split(' ').map(n => n[0]).join('') || 'AC'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{currentUser?.name || 'Accountant'}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">
                      {currentUser?.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {currentUser?.role} • {currentUser?.department}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={toggleTheme}>
                  {theme === 'dark' ? (
                    <Sun className="mr-2 h-4 w-4" />
                  ) : (
                    <Moon className="mr-2 h-4 w-4" />
                  )}
                  <span>Toggle theme</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className={`${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static inset-y-0 left-0 z-50 w-64 border-r bg-card/50 transition-transform duration-200 ease-in-out md:transition-none`}>
          <div className="flex h-full flex-col">
            <nav className="flex-1 space-y-1 p-4">
              {sidebarNav.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.name)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeNav === item.name
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  {item.icon}
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium truncate block">{item.name}</span>
                    {item.description && (
                      <span className="text-xs text-muted-foreground truncate block">
                        {item.description}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden" 
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>
              Customize your dashboard preferences
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="logo-text" className="text-right">
                Logo Text
              </Label>
              <Input
                id="logo-text"
                value={tempLogoText}
                onChange={(e) => setTempLogoText(e.target.value)}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSettingsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveSettings}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default BillingMainDashboard;