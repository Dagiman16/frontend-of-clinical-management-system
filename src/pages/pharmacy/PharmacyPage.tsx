import { useState, useEffect } from 'react';
import { Search, Plus, Trash2, Edit, Eye, Download, Package, AlertTriangle, TrendingUp, ShoppingCart, X, Calendar, Filter } from 'lucide-react';
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';

interface Medication {
  id: number;
  name: string;
  genericName: string;
  category: string;
  type: string;
  quantity: number;
  unit: string;
  price: number;
  expiryDate: string;
  supplier: string;
  batchNumber: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  minStockLevel: number;
  maxStockLevel: number;
  location: string;
  description?: string;
  pharmacist?: string;
  pharmacistRole?: string;
}

const mockMedications: Medication[] = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    genericName: 'Acetaminophen',
    category: 'Analgesic',
    type: 'Tablet',
    quantity: 150,
    unit: 'Tablets',
    price: 5.50,
    expiryDate: '2025-12-31',
    supplier: 'PharmaCorp',
    batchNumber: 'PC2024001',
    status: 'In Stock',
    minStockLevel: 50,
    maxStockLevel: 500,
    location: 'A1-B2',
    description: 'Pain reliever and fever reducer',
    pharmacist: 'Dr. Tesfaye Bekele',
    pharmacistRole: 'Senior Pharmacist'
  },
  {
    id: 2,
    name: 'Amoxicillin 250mg',
    genericName: 'Amoxicillin',
    category: 'Antibiotic',
    type: 'Capsule',
    quantity: 25,
    unit: 'Capsules',
    price: 12.75,
    expiryDate: '2025-06-15',
    supplier: 'MedSupply Inc',
    batchNumber: 'MS2024002',
    status: 'Low Stock',
    minStockLevel: 50,
    maxStockLevel: 300,
    location: 'B3-C1',
    description: 'Broad-spectrum antibiotic',
    pharmacist: 'Dr. Alem Gebre',
    pharmacistRole: 'Pharmacist'
  },
  {
    id: 3,
    name: 'Ibuprofen 400mg',
    genericName: 'Ibuprofen',
    category: 'NSAID',
    type: 'Tablet',
    quantity: 0,
    unit: 'Tablets',
    price: 8.25,
    expiryDate: '2025-09-20',
    supplier: 'HealthPharm',
    batchNumber: 'HP2024003',
    status: 'Out of Stock',
    minStockLevel: 30,
    maxStockLevel: 400,
    location: 'A2-B1',
    description: 'Anti-inflammatory and pain reliever',
    pharmacist: 'Dr. Meron Tesfaye',
    pharmacistRole: 'Junior Pharmacist'
  },
  {
    id: 4,
    name: 'Aspirin 100mg',
    genericName: 'Acetylsalicylic Acid',
    category: 'Antiplatelet',
    type: 'Tablet',
    quantity: 200,
    unit: 'Tablets',
    price: 4.50,
    expiryDate: '2026-01-10',
    supplier: 'PharmaCorp',
    batchNumber: 'PC2024004',
    status: 'In Stock',
    minStockLevel: 40,
    maxStockLevel: 600,
    location: 'A1-C3',
    description: 'Blood thinner and pain reliever',
    pharmacist: 'Dr. Tesfaye Bekele',
    pharmacistRole: 'Senior Pharmacist'
  },
  {
    id: 5,
    name: 'Metformin 500mg',
    genericName: 'Metformin HCl',
    category: 'Antidiabetic',
    type: 'Tablet',
    quantity: 80,
    unit: 'Tablets',
    price: 15.00,
    expiryDate: '2025-11-30',
    supplier: 'MedSupply Inc',
    batchNumber: 'MS2024005',
    status: 'In Stock',
    minStockLevel: 60,
    maxStockLevel: 500,
    location: 'C2-D1',
    description: 'Type 2 diabetes medication',
    pharmacist: 'Dr. Alem Gebre',
    pharmacistRole: 'Pharmacist'
  },
  {
    id: 6,
    name: 'Salbutamol Inhaler',
    genericName: 'Albuterol',
    category: 'Bronchodilator',
    type: 'Inhaler',
    quantity: 15,
    unit: 'Inhalers',
    price: 22.50,
    expiryDate: '2025-08-25',
    supplier: 'HealthPharm',
    batchNumber: 'HP2024006',
    status: 'Low Stock',
    minStockLevel: 20,
    maxStockLevel: 200,
    location: 'D3-E1',
    description: 'Asthma and COPD treatment',
    pharmacist: 'Dr. Meron Tesfaye',
    pharmacistRole: 'Junior Pharmacist'
  },
];

const categoryColors: Record<string, string> = {
  'Analgesic': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Antibiotic': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'NSAID': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'Antiplatelet': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'Antidiabetic': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Bronchodilator': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
};

export default function PharmacyPage() {
  const { token } = useAuthStore();
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hoveredMedication, setHoveredMedication] = useState<Medication | null>(null);
  const [viewDialog, setViewDialog] = useState<Medication | null>(null);
  const [editDialog, setEditDialog] = useState<Medication | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<Medication | null>(null);

  // Fetch medications from database
  useEffect(() => {
    fetchMedications();
  }, []);

  const fetchMedications = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const data = await api.medications.getAll(token) as any;
      // Map backend data to frontend interface
      const mapped = data.map((m: any) => ({
        id: m._id,
        name: m.name,
        genericName: m.genericName || m.name,
        category: m.category || 'General',
        type: m.type || 'Tablet',
        quantity: m.quantity || 0,
        unit: m.unit || 'Units',
        price: m.price || 0,
        expiryDate: m.expiryDate || new Date().toISOString(),
        supplier: m.supplier || 'N/A',
        batchNumber: m.batchNumber || 'N/A',
        status: m.status || 'In Stock',
        minStockLevel: m.minStockLevel || 10,
        maxStockLevel: m.maxStockLevel || 100,
        location: m.location || 'N/A',
        description: m.description,
      }));
      setMedications(mapped);
    } catch (error) {
      toast.error('Failed to load medications');
    } finally {
      setLoading(false);
    }
  };

  const filteredMedications = medications.filter((medication) => {
    const matchesSearch = 
      medication.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medication.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medication.batchNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || medication.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || medication.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting inventory as ${format.toUpperCase()}...`);
  };

  const getStockPercentage = (medication: Medication) => {
    return (medication.quantity / medication.maxStockLevel) * 100;
  };

  const lowStockItems = medications.filter(m => m.status === 'Low Stock' || m.status === 'Out of Stock');
  const totalValue = medications.reduce((sum, m) => sum + (m.quantity * m.price), 0);

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Pharmacy / Inventory Management</h1>
            <p className="text-sm text-muted-foreground">
              Showing {filteredMedications.length} of {mockMedications.length} medications
            </p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('pdf')}
              className="flex-1 sm:flex-none"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('excel')}
              className="flex-1 sm:flex-none"
            >
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 flex-1 sm:flex-none"
              onClick={() => setAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Medication
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                <Package className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Items</p>
                <h3 className="text-2xl font-bold text-foreground">{mockMedications.length}</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">In Stock</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {mockMedications.filter(m => m.status === 'In Stock').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Low Stock</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {lowStockItems.length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Value</p>
                <h3 className="text-2xl font-bold text-foreground">{totalValue.toFixed(2)} ETB</h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, generic name, or batch number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="In Stock">In Stock</SelectItem>
                  <SelectItem value="Low Stock">Low Stock</SelectItem>
                  <SelectItem value="Out of Stock">Out of Stock</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-[160px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Analgesic">Analgesic</SelectItem>
                  <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                  <SelectItem value="NSAID">NSAID</SelectItem>
                  <SelectItem value="Antiplatelet">Antiplatelet</SelectItem>
                  <SelectItem value="Antidiabetic">Antidiabetic</SelectItem>
                  <SelectItem value="Bronchodilator">Bronchodilator</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Medication
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Category & Type
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Quantity
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden xl:table-cell">
                    Price & Location
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden 2xl:table-cell">
                    Pharmacist
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMedications.map((medication) => (
                  <tr
                    key={medication.id}
                    className="border-b border-border hover:bg-muted/30 transition-colors relative group"
                    onMouseEnter={() => setHoveredMedication(medication)}
                    onMouseLeave={() => setHoveredMedication(null)}
                  >
                    <td className="px-4 py-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">{medication.name}</p>
                        <p className="text-xs text-muted-foreground">{medication.genericName}</p>
                        <p className="text-xs text-muted-foreground mt-1">Batch: {medication.batchNumber}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="space-y-1">
                        <Badge className={categoryColors[medication.category] || ''}>
                          {medication.category}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">Type: {medication.type}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {medication.quantity} {medication.unit}
                        </p>
                        <div className="w-full bg-muted rounded-full h-2 mt-1">
                          <div
                            className={`h-2 rounded-full ${
                              getStockPercentage(medication) > 50 ? 'bg-green-500' :
                              getStockPercentage(medication) > 20 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(getStockPercentage(medication), 100)}%` }}
                          />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Min: {medication.minStockLevel} | Max: {medication.maxStockLevel}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden xl:table-cell">
                      <p className="text-sm font-medium text-foreground">{medication.price.toFixed(2)} ETB</p>
                      <p className="text-xs text-muted-foreground">Location: {medication.location}</p>
                      <p className="text-xs text-muted-foreground">Supplier: {medication.supplier}</p>
                    </td>
                    <td className="px-4 py-4 hidden 2xl:table-cell">
                      {medication.pharmacist && (
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-foreground">{medication.pharmacist}</p>
                          <Badge variant="outline" className="text-xs">
                            {medication.pharmacistRole}
                          </Badge>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <Badge 
                        variant={medication.status === 'In Stock' ? 'default' : 'secondary'}
                        className={
                          medication.status === 'In Stock' ? 'bg-green-500 hover:bg-green-600' :
                          medication.status === 'Low Stock' ? 'bg-yellow-500 hover:bg-yellow-600' :
                          'bg-red-500 hover:bg-red-600'
                        }
                      >
                        {medication.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        Exp: {new Date(medication.expiryDate).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-primary hover:text-primary/80 hover:bg-primary/10"
                              onClick={() => setViewDialog(medication)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Details</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-green-500 hover:text-green-600 hover:bg-green-500/10"
                              onClick={() => setEditDialog(medication)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Medication</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/10"
                              onClick={() => setDeleteDialog(medication)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Medication</TooltipContent>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Details Dialog */}
        <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Medication Details</DialogTitle>
              <DialogDescription>Complete information and inventory status</DialogDescription>
            </DialogHeader>
            {viewDialog && (
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{viewDialog.name}</h3>
                    <p className="text-muted-foreground">{viewDialog.genericName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={categoryColors[viewDialog.category]}>
                        {viewDialog.category}
                      </Badge>
                      <Badge 
                        className={
                          viewDialog.status === 'In Stock' ? 'bg-green-500' :
                          viewDialog.status === 'Low Stock' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }
                      >
                        {viewDialog.status}
                      </Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Package className="w-8 h-8 text-cyan-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">
                          {viewDialog.quantity} {viewDialog.unit}
                        </p>
                        <p className="text-xs text-muted-foreground">Current Stock</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-8 h-8 text-purple-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">
                          {(viewDialog.quantity * viewDialog.price).toFixed(2)} ETB
                        </p>
                        <p className="text-xs text-muted-foreground">Stock Value</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-8 h-8 text-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {new Date(viewDialog.expiryDate).toLocaleDateString()}
                        </p>
                        <p className="text-xs text-muted-foreground">Expiry Date</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <ShoppingCart className="w-8 h-8 text-green-500" />
                      <div>
                        <p className="text-sm font-bold text-foreground">
                          {viewDialog.price.toFixed(2)} ETB
                        </p>
                        <p className="text-xs text-muted-foreground">Unit Price</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Inventory Information</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <p className="font-medium text-foreground">{viewDialog.type}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Batch Number</p>
                      <p className="font-medium text-foreground">{viewDialog.batchNumber}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Location</p>
                      <p className="font-medium text-foreground">{viewDialog.location}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Supplier</p>
                      <p className="font-medium text-foreground">{viewDialog.supplier}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Stock Levels</p>
                      <p className="font-medium text-foreground">
                        Min: {viewDialog.minStockLevel} | Max: {viewDialog.maxStockLevel}
                      </p>
                    </div>
                    {viewDialog.pharmacist && (
                      <div>
                        <p className="text-muted-foreground">Pharmacist</p>
                        <p className="font-medium text-foreground">{viewDialog.pharmacist}</p>
                        <Badge variant="outline" className="mt-1 text-xs">
                          {viewDialog.pharmacistRole}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>

                {viewDialog.description && (
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Description</h4>
                    <p className="text-sm text-muted-foreground">{viewDialog.description}</p>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Add/Edit Medication Dialog */}
        <Dialog open={addDialog || !!editDialog} onOpenChange={() => { setAddDialog(false); setEditDialog(null); }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editDialog ? 'Edit Medication' : 'Add New Medication'}</DialogTitle>
              <DialogDescription>
                {editDialog ? 'Update medication information' : 'Add a new medication to inventory'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label>Medication Name *</Label>
                <Input placeholder="Paracetamol 500mg" defaultValue={editDialog?.name} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Generic Name *</Label>
                <Input placeholder="Acetaminophen" defaultValue={editDialog?.genericName} />
              </div>
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select defaultValue={editDialog?.category || 'analgesic'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Analgesic">Analgesic</SelectItem>
                    <SelectItem value="Antibiotic">Antibiotic</SelectItem>
                    <SelectItem value="NSAID">NSAID</SelectItem>
                    <SelectItem value="Antiplatelet">Antiplatelet</SelectItem>
                    <SelectItem value="Antidiabetic">Antidiabetic</SelectItem>
                    <SelectItem value="Bronchodilator">Bronchodilator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Unit *</Label>
                <Select defaultValue={editDialog?.unit || 'tablets'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tablets">Tablets</SelectItem>
                    <SelectItem value="Capsules">Capsules</SelectItem>
                    <SelectItem value="Inhalers">Inhalers</SelectItem>
                    <SelectItem value="Bottles">Bottles</SelectItem>
                    <SelectItem value="Vials">Vials</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Quantity *</Label>
                <Input type="number" placeholder="100" defaultValue={editDialog?.quantity} />
              </div>
              <div className="space-y-2">
                <Label>Unit Price (ETB) *</Label>
                <Input type="number" step="0.01" placeholder="5.50" defaultValue={editDialog?.price} />
              </div>
              <div className="space-y-2">
                <Label>Pharmacist Name</Label>
                <Input placeholder="Dr. Tesfaye Bekele" defaultValue={editDialog?.pharmacist} />
              </div>
              <div className="space-y-2">
                <Label>Pharmacist Role</Label>
                <Select defaultValue={editDialog?.pharmacistRole || 'pharmacist'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Senior Pharmacist">Senior Pharmacist</SelectItem>
                    <SelectItem value="Pharmacist">Pharmacist</SelectItem>
                    <SelectItem value="Junior Pharmacist">Junior Pharmacist</SelectItem>
                    <SelectItem value="Pharmacy Technician">Pharmacy Technician</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Batch Number *</Label>
                <Input placeholder="PC2024001" defaultValue={editDialog?.batchNumber} />
              </div>
              <div className="space-y-2">
                <Label>Expiry Date *</Label>
                <Input type="date" defaultValue={editDialog?.expiryDate} />
              </div>
              <div className="space-y-2">
                <Label>Supplier *</Label>
                <Input placeholder="PharmaCorp" defaultValue={editDialog?.supplier} />
              </div>
              <div className="space-y-2">
                <Label>Location *</Label>
                <Input placeholder="A1-B2" defaultValue={editDialog?.location} />
              </div>
              <div className="space-y-2">
                <Label>Min Stock Level *</Label>
                <Input type="number" placeholder="50" defaultValue={editDialog?.minStockLevel} />
              </div>
              <div className="space-y-2">
                <Label>Max Stock Level *</Label>
                <Input type="number" placeholder="500" defaultValue={editDialog?.maxStockLevel} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Description (Optional)</Label>
                <Textarea placeholder="Medication description..." rows={3} defaultValue={editDialog?.description} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setAddDialog(false); setEditDialog(null); }}>
                Cancel
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                {editDialog ? 'Update Medication' : 'Add Medication'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Medication?</DialogTitle>
              <DialogDescription>
                Are you sure you want to remove {deleteDialog?.name} from inventory? 
                This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialog(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => setDeleteDialog(null)}>
                Delete Medication
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}


