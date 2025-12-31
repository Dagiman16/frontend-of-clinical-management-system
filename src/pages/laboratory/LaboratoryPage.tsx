import { useState, useEffect } from 'react';
import { Search, Filter, Plus, Trash2, Edit, Eye, Download, FlaskConical, Users, Activity, Clock, TestTube, Microscope } from 'lucide-react';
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

interface LabStaff {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  availability: 'Available' | 'Busy' | 'Off Duty';
  experience: string;
  testsToday: number;
  specialization: string;
  shift: string;
  photo?: string;
}

const roleColors: Record<string, string> = {
  'Senior Lab Technician': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Lab Technician': 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  'Junior Lab Technician': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
};

export default function LaboratoryPage() {
  const { token } = useAuthStore();
  const [labStaff, setLabStaff] = useState<LabStaff[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hoveredStaff, setHoveredStaff] = useState<LabStaff | null>(null);
  const [viewDialog, setViewDialog] = useState<LabStaff | null>(null);
  const [editDialog, setEditDialog] = useState<LabStaff | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<LabStaff | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    phone: '',
    email: '',
    department: '',
    status: 'Active' as 'Active' | 'On Leave' | 'Inactive',
    availability: 'Available' as 'Available' | 'Busy' | 'Off Duty',
    experience: '',
    specialization: '',
    shift: '',
  });

  // Fetch lab staff from database
  useEffect(() => {
    fetchLabStaff();
  }, []);

  const fetchLabStaff = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const data = await api.labStaff.getAll(token) as any;
      // Map backend data to frontend interface
      const mapped = data.map((staff: any) => ({
        id: staff._id,
        name: staff.name,
        role: staff.role || 'Lab Technician',
        phone: staff.phone || 'N/A',
        email: staff.email || 'N/A',
        department: staff.department || 'Clinical Laboratory',
        status: staff.status || 'Active',
        availability: staff.availability || 'Available',
        experience: staff.experience || '1 year',
        testsToday: staff.testsToday || 0,
        specialization: staff.specialization || 'General Lab',
        shift: staff.shift || 'Morning (8AM-4PM)',
        photo: staff.photo,
      }));
      setLabStaff(mapped);
    } catch (error) {
      toast.error('Failed to load lab staff');
    } finally {
      setLoading(false);
    }
  };

  const filteredLabStaff = labStaff.filter((staff) => {
    const matchesSearch = 
      staff.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      staff.phone.includes(searchQuery) ||
      staff.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || staff.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || staff.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting lab staff list as ${format.toUpperCase()}...`);
  };

  const handleAdd = async () => {
    if (!token) return;
    try {
      await api.labStaff.create(token, formData);
      toast.success('Lab staff added successfully!');
      setAddDialog(false);
      setFormData({
        name: '',
        role: '',
        phone: '',
        email: '',
        department: '',
        status: 'Active',
        availability: 'Available',
        experience: '',
        specialization: '',
        shift: '',
      });
      fetchLabStaff(); // Refresh the list
    } catch (error) {
      toast.error('Failed to add lab staff');
    }
  };

  const handleEdit = async () => {
    if (!editDialog || !token) return;
    try {
      await api.labStaff.update(token, editDialog.id.toString(), formData);
      toast.success('Lab staff information updated successfully!');
      setEditDialog(null);
      fetchLabStaff(); // Refresh the list
    } catch (error) {
      toast.error('Failed to update lab staff');
    }
  };

  const handleDelete = async () => {
    if (!deleteDialog || !token) return;
    try {
      await api.labStaff.delete(token, deleteDialog.id.toString());
      toast.success('Lab staff deleted successfully!');
      setDeleteDialog(null);
      fetchLabStaff(); // Refresh the list
    } catch (error) {
      toast.error('Failed to delete lab staff');
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Laboratory Management</h1>
            <p className="text-sm text-muted-foreground">
              {loading ? 'Loading...' : `Showing ${filteredLabStaff.length} of ${labStaff.length} lab staff`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('pdf')}
              className="flex-1 sm:flex-none text-foreground"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExport('excel')}
              className="flex-1 sm:flex-none text-foreground"
            >
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
            <Button 
              className="bg-violet-500 hover:bg-violet-600 text-white flex-1 sm:flex-none"
              onClick={() => setAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Lab Staff
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Lab Staff</p>
                <h3 className="text-2xl font-bold text-foreground">{labStaff.length}</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Activity className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Available</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {labStaff.filter(s => s.availability === 'Available').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">On Leave</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {labStaff.filter(s => s.status === 'On Leave').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                <TestTube className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tests Today</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {labStaff.reduce((sum, s) => sum + s.testsToday, 0)}
                </h3>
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
                placeholder="Search by name, phone, or email..."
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
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="On Leave">On Leave</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="Senior Lab Technician">Senior Lab Technician</SelectItem>
                  <SelectItem value="Lab Technician">Lab Technician</SelectItem>
                  <SelectItem value="Junior Lab Technician">Junior Lab Technician</SelectItem>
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
                    Lab Staff
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Role & Department
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Contact
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden xl:table-cell">
                    Performance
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
                {filteredLabStaff.map((staff) => (
                  <tr
                    key={staff.id}
                    className="border-b border-border hover:bg-muted/30 transition-colors relative group"
                    onMouseEnter={() => setHoveredStaff(staff)}
                    onMouseLeave={() => setHoveredStaff(null)}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={staff.photo} />
                          <AvatarFallback className="bg-violet-500/10 text-violet-600 dark:text-violet-400">
                            {staff.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{staff.name}</p>
                          <p className="text-xs text-muted-foreground">{staff.experience} exp</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <p className="text-sm text-foreground">{staff.role}</p>
                      <Badge className={`mt-1 text-xs ${roleColors[staff.role] || ''}`}>
                        {staff.department}
                      </Badge>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">{staff.phone}</p>
                        <p className="text-xs text-muted-foreground">{staff.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden xl:table-cell">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <TestTube className="w-3 h-3 text-violet-500" />
                          <span className="text-foreground font-medium">{staff.testsToday}</span>
                          <span className="text-muted-foreground">tests today</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Microscope className="w-3 h-3 text-cyan-500" />
                          <span className="text-muted-foreground">{staff.specialization}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col gap-1">
                        <Badge 
                          variant={staff.status === 'Active' ? 'default' : 'secondary'}
                          className={
                            staff.status === 'Active' ? 'bg-green-500 hover:bg-green-600' :
                            staff.status === 'On Leave' ? 'bg-yellow-500 hover:bg-yellow-600' :
                            'bg-gray-500 hover:bg-gray-600'
                          }
                        >
                          {staff.status}
                        </Badge>
                        <span className={`text-xs font-medium ${
                          staff.availability === 'Available' ? 'text-green-600 dark:text-green-400' :
                          staff.availability === 'Busy' ? 'text-orange-600 dark:text-orange-400' :
                          'text-gray-500'
                        }`}>
                          {staff.availability}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-foreground hover:text-cyan-500 hover:bg-cyan-500/10"
                              onClick={() => setViewDialog(staff)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Profile</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-foreground hover:text-green-500 hover:bg-green-500/10"
                              onClick={() => {
                                setEditDialog(staff);
                                setFormData({
                                  name: staff.name,
                                  role: staff.role,
                                  phone: staff.phone,
                                  email: staff.email,
                                  department: staff.department,
                                  status: staff.status,
                                  availability: staff.availability,
                                  experience: staff.experience,
                                  specialization: staff.specialization,
                                  shift: staff.shift,
                                });
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Information</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0 text-foreground hover:text-red-500 hover:bg-red-500/10"
                              onClick={() => setDeleteDialog(staff)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Lab Staff</TooltipContent>
                        </Tooltip>
                      </div>
                    </td>

                    {/* Hover Preview Card */}
                    {hoveredStaff?.id === staff.id && (
                      <td className="absolute left-full ml-2 top-0 z-50 hidden xl:block">
                        <Card className="w-72 p-4 shadow-2xl border-2 animate-in fade-in slide-in-from-left-2">
                          <div className="flex items-center gap-3 mb-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={staff.photo} />
                              <AvatarFallback className="bg-violet-500/10 text-violet-600 dark:text-violet-400">
                                {staff.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground">{staff.name}</p>
                              <p className="text-xs text-muted-foreground">{staff.role}</p>
                            </div>
                          </div>
                          
                          <Separator className="my-3" />
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Availability:</span>
                              <Badge variant="outline" className={
                                staff.availability === 'Available' ? 'border-green-500 text-green-600' :
                                staff.availability === 'Busy' ? 'border-orange-500 text-orange-600' :
                                'border-gray-500 text-gray-600'
                              }>
                                {staff.availability}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Tests Today:</span>
                              <span className="font-medium text-violet-600">{staff.testsToday}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Specialization:</span>
                              <span className="font-medium text-foreground text-xs">{staff.specialization}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-muted-foreground">Shift:</span>
                              <span className="font-medium text-foreground">{staff.shift}</span>
                            </div>
                          </div>
                        </Card>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Profile Dialog */}
        {viewDialog && (
          <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Lab Staff Profile</DialogTitle>
                <DialogDescription>
                  View complete information about {viewDialog.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={viewDialog.photo} />
                    <AvatarFallback className="bg-violet-500/10 text-violet-600 dark:text-violet-400 text-lg">
                      {viewDialog.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{viewDialog.name}</h3>
                    <p className="text-muted-foreground">{viewDialog.role}</p>
                    <Badge className={`mt-2 ${roleColors[viewDialog.role] || ''}`}>
                      {viewDialog.department}
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Phone</Label>
                    <p className="text-foreground font-medium">{viewDialog.phone}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Email</Label>
                    <p className="text-foreground font-medium">{viewDialog.email}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <Badge className={
                      viewDialog.status === 'Active' ? 'bg-green-500' :
                      viewDialog.status === 'On Leave' ? 'bg-yellow-500' :
                      'bg-gray-500'
                    }>
                      {viewDialog.status}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Availability</Label>
                    <Badge variant="outline" className={
                      viewDialog.availability === 'Available' ? 'border-green-500 text-green-600' :
                      viewDialog.availability === 'Busy' ? 'border-orange-500 text-orange-600' :
                      'border-gray-500 text-gray-600'
                    }>
                      {viewDialog.availability}
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Experience</Label>
                    <p className="text-foreground font-medium">{viewDialog.experience}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Specialization</Label>
                    <p className="text-foreground font-medium">{viewDialog.specialization}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Tests Today</Label>
                    <p className="text-foreground font-medium text-violet-600">{viewDialog.testsToday}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Shift</Label>
                    <p className="text-foreground font-medium">{viewDialog.shift}</p>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewDialog(null)} className="text-foreground">
                  Close
                </Button>
                <Button 
                  className="bg-violet-500 hover:bg-violet-600 text-white"
                  onClick={() => {
                    setViewDialog(null);
                    setEditDialog(viewDialog);
                    setFormData({
                      name: viewDialog.name,
                      role: viewDialog.role,
                      phone: viewDialog.phone,
                      email: viewDialog.email,
                      department: viewDialog.department,
                      status: viewDialog.status,
                      availability: viewDialog.availability,
                      experience: viewDialog.experience,
                      specialization: viewDialog.specialization,
                      shift: viewDialog.shift,
                    });
                  }}
                >
                  Edit Information
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Edit Dialog */}
        {editDialog && (
          <Dialog open={!!editDialog} onOpenChange={() => setEditDialog(null)}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Lab Staff Information</DialogTitle>
                <DialogDescription>
                  Update information for {editDialog.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name *</Label>
                    <Input 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Dr. Getachew Mekonnen"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Role *</Label>
                    <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Senior Lab Technician">Senior Lab Technician</SelectItem>
                        <SelectItem value="Lab Technician">Lab Technician</SelectItem>
                        <SelectItem value="Junior Lab Technician">Junior Lab Technician</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone *</Label>
                    <Input 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+251911234567"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="getachew@wucms.edu.et"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Department *</Label>
                    <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Clinical Laboratory">Clinical Laboratory</SelectItem>
                        <SelectItem value="Microbiology Lab">Microbiology Lab</SelectItem>
                        <SelectItem value="Pathology Lab">Pathology Lab</SelectItem>
                        <SelectItem value="Blood Bank">Blood Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status *</Label>
                    <Select value={formData.status} onValueChange={(value: any) => setFormData({...formData, status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Availability *</Label>
                    <Select value={formData.availability} onValueChange={(value: any) => setFormData({...formData, availability: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Busy">Busy</SelectItem>
                        <SelectItem value="Off Duty">Off Duty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Experience</Label>
                    <Input 
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      placeholder="8 years"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Specialization</Label>
                    <Input 
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                      placeholder="Hematology & Biochemistry"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Shift</Label>
                    <Input 
                      value={formData.shift}
                      onChange={(e) => setFormData({...formData, shift: e.target.value})}
                      placeholder="Morning (8AM-4PM)"
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditDialog(null)} className="text-foreground">
                  Cancel
                </Button>
                <Button onClick={handleEdit} className="bg-violet-500 hover:bg-violet-600 text-white">
                  Save Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Add Dialog */}
        {addDialog && (
          <Dialog open={addDialog} onOpenChange={setAddDialog}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Lab Staff</DialogTitle>
                <DialogDescription>
                  Add a new lab staff member to the system
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name *</Label>
                    <Input 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Dr. Getachew Mekonnen"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Role *</Label>
                    <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Senior Lab Technician">Senior Lab Technician</SelectItem>
                        <SelectItem value="Lab Technician">Lab Technician</SelectItem>
                        <SelectItem value="Junior Lab Technician">Junior Lab Technician</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone *</Label>
                    <Input 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+251911234567"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email *</Label>
                    <Input 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="getachew@wucms.edu.et"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Department *</Label>
                    <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Clinical Laboratory">Clinical Laboratory</SelectItem>
                        <SelectItem value="Microbiology Lab">Microbiology Lab</SelectItem>
                        <SelectItem value="Pathology Lab">Pathology Lab</SelectItem>
                        <SelectItem value="Blood Bank">Blood Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Status *</Label>
                    <Select value={formData.status} onValueChange={(value: any) => setFormData({...formData, status: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="On Leave">On Leave</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Availability *</Label>
                    <Select value={formData.availability} onValueChange={(value: any) => setFormData({...formData, availability: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Busy">Busy</SelectItem>
                        <SelectItem value="Off Duty">Off Duty</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Experience</Label>
                    <Input 
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      placeholder="8 years"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Specialization</Label>
                    <Input 
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                      placeholder="Hematology & Biochemistry"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Shift</Label>
                    <Input 
                      value={formData.shift}
                      onChange={(e) => setFormData({...formData, shift: e.target.value})}
                      placeholder="Morning (8AM-4PM)"
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddDialog(false)} className="text-foreground">
                  Cancel
                </Button>
                <Button onClick={handleAdd} className="bg-violet-500 hover:bg-violet-600 text-white">
                  Add Lab Staff
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Delete Dialog */}
        {deleteDialog && (
          <Dialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete Lab Staff</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete {deleteDialog.name}? This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDeleteDialog(null)} className="text-foreground">
                  Cancel
                </Button>
                <Button 
                  variant="destructive" 
                  onClick={handleDelete}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </TooltipProvider>
  );
}
