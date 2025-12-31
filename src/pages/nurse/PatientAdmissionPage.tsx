import { useState } from 'react';
import { Search, Filter, Plus, Trash2, Edit, Eye, Download, ClipboardList, Users, Activity, Clock, Phone, Mail, User } from 'lucide-react';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner'; // Assuming you have sonner installed and configured

interface Receptionist {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
  department: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  availability: 'Available' | 'Busy' | 'Off Duty';
  experience: string;
  appointmentsToday: number;
  shift: string;
  photo?: string;
}

const initialReceptionists: Receptionist[] = [
  {
    id: 1,
    name: 'Alem Gebre',
    role: 'Senior Receptionist',
    phone: '+251911234567',
    email: 'alem@wucms.edu.et',
    department: 'Main Reception',
    status: 'Active',
    availability: 'Available',
    experience: '5 years',
    appointmentsToday: 24,
    shift: 'Morning (8AM-4PM)',
  },
  {
    id: 2,
    name: 'Meron Tesfaye',
    role: 'Receptionist',
    phone: '+251922345678',
    email: 'meron@wucms.edu.et',
    department: 'Emergency Reception',
    status: 'Active',
    availability: 'Busy',
    experience: '3 years',
    appointmentsToday: 18,
    shift: 'Afternoon (12PM-8PM)',
  },
  {
    id: 3,
    name: 'Yonas Bekele',
    role: 'Junior Receptionist',
    phone: '+251933456789',
    email: 'yonas@wucms.edu.et',
    department: 'Main Reception',
    status: 'On Leave',
    availability: 'Off Duty',
    experience: '1 year',
    appointmentsToday: 0,
    shift: 'Evening (4PM-12AM)',
  },
  {
    id: 4,
    name: 'Selamawit Hailu',
    role: 'Receptionist',
    phone: '+251944567890',
    email: 'selam@wucms.edu.et',
    department: 'Outpatient Reception',
    status: 'Active',
    availability: 'Available',
    experience: '2 years',
    appointmentsToday: 15,
    shift: 'Morning (8AM-4PM)',
  },
];

const roleColors: Record<string, string> = {
  'Senior Receptionist': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  'Receptionist': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Junior Receptionist': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
};

export default function ReceptionPage() {
  const [receptionists, setReceptionists] = useState<Receptionist[]>(initialReceptionists);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [hoveredReceptionist, setHoveredReceptionist] = useState<Receptionist | null>(null);
  const [viewDialog, setViewDialog] = useState<Receptionist | null>(null);
  const [editDialog, setEditDialog] = useState<Receptionist | null>(null);
  const [addDialog, setAddDialog] = useState(false); // Kept for the dialog, but button removed
  const [deleteDialog, setDeleteDialog] = useState<Receptionist | null>(null);

  const [formData, setFormData] = useState<Partial<Receptionist>>({
    status: 'Active',
    availability: 'Available',
  });
  const [nextId, setNextId] = useState(initialReceptionists.length > 0 ? Math.max(...initialReceptionists.map(r => r.id)) + 1 : 1);


  const filteredReceptionists = receptionists.filter((receptionist) => {
    const matchesSearch =
      receptionist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      receptionist.phone.includes(searchQuery) ||
      receptionist.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      receptionist.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      receptionist.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || receptionist.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || receptionist.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting receptionists list as ${format.toUpperCase()}...`);
  };

  const handleAdd = () => {
    if (formData.name && formData.role && formData.phone && formData.email && formData.department && formData.experience && formData.shift) {
      const newReceptionist: Receptionist = {
        id: nextId,
        appointmentsToday: 0, // Default for new
        ...formData,
      } as Receptionist; // Cast to Receptionist as all required fields are checked

      setReceptionists([...receptionists, newReceptionist]);
      setNextId(nextId + 1);
      toast.success('Receptionist added successfully!');
      setAddDialog(false);
      setFormData({ status: 'Active', availability: 'Available' }); // Reset form
    } else {
      toast.error('Please fill all required fields to add a receptionist.');
    }
  };

  const handleEdit = () => {
    if (editDialog && formData.name && formData.role && formData.phone && formData.email && formData.department && formData.experience && formData.shift) {
      setReceptionists(receptionists.map(r =>
        r.id === editDialog.id ? { ...r, ...formData } as Receptionist : r
      ));
      toast.success('Receptionist information updated successfully!');
      setEditDialog(null);
      setFormData({ status: 'Active', availability: 'Available' }); // Reset form
    } else {
      toast.error('Please fill all required fields to update a receptionist.');
    }
  };

  const handleDelete = () => {
    if (deleteDialog) {
      setReceptionists(receptionists.filter(r => r.id !== deleteDialog.id));
      toast.success('Receptionist deleted successfully!');
      setDeleteDialog(null);
    }
  };

  // Function to open add dialog and reset form
  const openAddDialog = () => {
    setFormData({
      name: '',
      role: 'Receptionist', // Default role
      phone: '',
      email: '',
      department: 'Main Reception', // Default department
      status: 'Active',
      availability: 'Available',
      experience: '',
      shift: 'Morning (8AM-4PM)', // Default shift
    });
    setAddDialog(true);
  };

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Reception Management</h1>
            <p className="text-sm text-muted-foreground">
              Showing {filteredReceptionists.length} of {receptionists.length} receptionists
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
            {/* REMOVED: "Add Receptionist" Button */}
            {/* <Button
              className="bg-amber-500 hover:bg-amber-600 text-white flex-1 sm:flex-none"
              onClick={openAddDialog}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Receptionist
            </Button> */}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Receptionists</p>
                <h3 className="text-2xl font-bold text-foreground">{receptionists.length}</h3>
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
                  {receptionists.filter(r => r.availability === 'Available').length}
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
                  {receptionists.filter(r => r.status === 'On Leave').length}
                </h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                <ClipboardList className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Today's Appointments</p>
                <h3 className="text-2xl font-bold text-foreground">
                  {receptionists.reduce((sum, r) => sum + r.appointmentsToday, 0)}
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
                placeholder="Search by name, phone, email, department, or role..."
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
                  {[...new Set(receptionists.map(r => r.role))].map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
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
                    Receptionist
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
                {filteredReceptionists.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-muted-foreground">
                      No receptionists found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredReceptionists.map((receptionist) => (
                    <tr
                      key={receptionist.id}
                      className="border-b border-border hover:bg-muted/30 transition-colors relative group"
                      onMouseEnter={() => setHoveredReceptionist(receptionist)}
                      onMouseLeave={() => setHoveredReceptionist(null)}
                    >
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={receptionist.photo} />
                            <AvatarFallback className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                              {receptionist.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">{receptionist.name}</p>
                            <p className="text-xs text-muted-foreground">{receptionist.experience} exp</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <p className="text-sm text-foreground">{receptionist.role}</p>
                        <Badge className={`mt-1 text-xs ${roleColors[receptionist.role] || ''}`}>
                          {receptionist.department}
                        </Badge>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="w-3 h-3 text-muted-foreground" />
                            <span className="text-foreground">{receptionist.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <Mail className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{receptionist.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 hidden xl:table-cell">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs">
                            <ClipboardList className="w-3 h-3 text-amber-500" />
                            <span className="text-foreground font-medium">{receptionist.appointmentsToday}</span>
                            <span className="text-muted-foreground">appointments today</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <Clock className="w-3 h-3 text-cyan-500" />
                            <span className="text-muted-foreground">{receptionist.shift}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1">
                          <Badge
                            variant={receptionist.status === 'Active' ? 'default' : 'secondary'}
                            className={
                              receptionist.status === 'Active' ? 'bg-green-500 hover:bg-green-600' :
                              receptionist.status === 'On Leave' ? 'bg-yellow-500 hover:bg-yellow-600' :
                              'bg-gray-500 hover:bg-gray-600'
                            }
                          >
                            {receptionist.status}
                          </Badge>
                          <span className={`text-xs font-medium ${
                            receptionist.availability === 'Available' ? 'text-green-600 dark:text-green-400' :
                            receptionist.availability === 'Busy' ? 'text-orange-600 dark:text-orange-400' :
                            'text-gray-500'
                          }`}>
                            {receptionist.availability}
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
                                onClick={() => setViewDialog(receptionist)}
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
                                  setEditDialog(receptionist);
                                  setFormData({
                                    name: receptionist.name,
                                    role: receptionist.role,
                                    phone: receptionist.phone,
                                    email: receptionist.email,
                                    department: receptionist.department,
                                    status: receptionist.status,
                                    availability: receptionist.availability,
                                    experience: receptionist.experience,
                                    shift: receptionist.shift,
                                    photo: receptionist.photo,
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
                                onClick={() => setDeleteDialog(receptionist)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete Receptionist</TooltipContent>
                          </Tooltip>
                        </div>
                      </td>

                      {/* Hover Preview Card */}
                      {hoveredReceptionist?.id === receptionist.id && (
                        <td className="absolute left-full ml-2 top-0 z-50 hidden xl:block">
                          <Card className="w-72 p-4 shadow-2xl border-2 animate-in fade-in slide-in-from-left-2">
                            <div className="flex items-center gap-3 mb-3">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={receptionist.photo} />
                                <AvatarFallback className="bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                  {receptionist.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold text-foreground">{receptionist.name}</p>
                                <p className="text-xs text-muted-foreground">{receptionist.role}</p>
                              </div>
                            </div>

                            <Separator className="my-3" />

                            <div className="space-y-2 text-sm">
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Availability:</span>
                                <Badge variant="outline" className={
                                  receptionist.availability === 'Available' ? 'border-green-500 text-green-600' :
                                  receptionist.availability === 'Busy' ? 'border-orange-500 text-orange-600' :
                                  'border-gray-500 text-gray-600'
                                }>
                                  {receptionist.availability}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Appointments Today:</span>
                                <span className="font-medium text-amber-600">{receptionist.appointmentsToday}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Shift:</span>
                                <span className="font-medium text-foreground">{receptionist.shift}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-muted-foreground">Department:</span>
                                <span className="font-medium text-foreground">{receptionist.department}</span>
                              </div>
                            </div>
                          </Card>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Profile Dialog */}
        {viewDialog && (
          <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Receptionist Profile</DialogTitle>
                <DialogDescription>
                  View complete information about {viewDialog.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={viewDialog.photo} />
                    <AvatarFallback className="bg-amber-500/10 text-amber-600 dark:text-amber-400 text-lg">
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
                    <Label className="text-muted-foreground">Shift</Label>
                    <p className="text-foreground font-medium">{viewDialog.shift}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Appointments Today</Label>
                    <p className="text-foreground font-medium text-amber-600">{viewDialog.appointmentsToday}</p>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewDialog(null)} className="text-foreground">
                  Close
                </Button>
                <Button
                  className="bg-amber-500 hover:bg-amber-600 text-white"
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
                      shift: viewDialog.shift,
                      photo: viewDialog.photo,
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
                <DialogTitle>Edit Receptionist Information</DialogTitle>
                <DialogDescription>
                  Update information for {editDialog.name}. Fields marked with * are required.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name">Full Name *</Label>
                    <Input
                      id="edit-name"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Alem Gebre"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-role">Role *</Label>
                    <Select value={formData.role || ''} onValueChange={(value) => setFormData({...formData, role: value})} required>
                      <SelectTrigger id="edit-role">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Senior Receptionist">Senior Receptionist</SelectItem>
                        <SelectItem value="Receptionist">Receptionist</SelectItem>
                        <SelectItem value="Junior Receptionist">Junior Receptionist</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-phone">Phone *</Label>
                    <Input
                      id="edit-phone"
                      value={formData.phone || ''}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+251911234567"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-email">Email *</Label>
                    <Input
                      id="edit-email"
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="alem@wucms.edu.et"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-department">Department *</Label>
                    <Select value={formData.department || ''} onValueChange={(value) => setFormData({...formData, department: value})} required>
                      <SelectTrigger id="edit-department">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Main Reception">Main Reception</SelectItem>
                        <SelectItem value="Emergency Reception">Emergency Reception</SelectItem>
                        <SelectItem value="Outpatient Reception">Outpatient Reception</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-status">Status *</Label>
                    <Select value={formData.status || 'Active'} onValueChange={(value: any) => setFormData({...formData, status: value})} required>
                      <SelectTrigger id="edit-status">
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
                    <Label htmlFor="edit-availability">Availability *</Label>
                    <Select value={formData.availability || 'Available'} onValueChange={(value: any) => setFormData({...formData, availability: value})} required>
                      <SelectTrigger id="edit-availability">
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
                    <Label htmlFor="edit-experience">Experience</Label>
                    <Input
                      id="edit-experience"
                      value={formData.experience || ''}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      placeholder="5 years"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-shift">Shift</Label>
                    <Input
                      id="edit-shift"
                      value={formData.shift || ''}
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
                <Button onClick={handleEdit} className="bg-amber-500 hover:bg-amber-600 text-white">
                  Save Changes
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Add Dialog (Kept in code for potential re-addition or internal admin use, but not exposed by button) */}
        {addDialog && (
          <Dialog open={addDialog} onOpenChange={setAddDialog}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Receptionist</DialogTitle>
                <DialogDescription>
                  Add a new receptionist to the system. Fields marked with * are required.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="add-name">Full Name *</Label>
                    <Input
                      id="add-name"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Alem Gebre"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-role">Role *</Label>
                    <Select value={formData.role || ''} onValueChange={(value) => setFormData({...formData, role: value})} required>
                      <SelectTrigger id="add-role">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Senior Receptionist">Senior Receptionist</SelectItem>
                        <SelectItem value="Receptionist">Receptionist</SelectItem>
                        <SelectItem value="Junior Receptionist">Junior Receptionist</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-phone">Phone *</Label>
                    <Input
                      id="add-phone"
                      value={formData.phone || ''}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+251911234567"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-email">Email *</Label>
                    <Input
                      id="add-email"
                      type="email"
                      value={formData.email || ''}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="alem@wucms.edu.et"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-department">Department *</Label>
                    <Select value={formData.department || ''} onValueChange={(value) => setFormData({...formData, department: value})} required>
                      <SelectTrigger id="add-department">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Main Reception">Main Reception</SelectItem>
                        <SelectItem value="Emergency Reception">Emergency Reception</SelectItem>
                        <SelectItem value="Outpatient Reception">Outpatient Reception</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-status">Status *</Label>
                    <Select value={formData.status || 'Active'} onValueChange={(value: any) => setFormData({...formData, status: value})} required>
                      <SelectTrigger id="add-status">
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
                    <Label htmlFor="add-availability">Availability *</Label>
                    <Select value={formData.availability || 'Available'} onValueChange={(value: any) => setFormData({...formData, availability: value})} required>
                      <SelectTrigger id="add-availability">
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
                    <Label htmlFor="add-experience">Experience</Label>
                    <Input
                      id="add-experience"
                      value={formData.experience || ''}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      placeholder="5 years"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-shift">Shift</Label>
                    <Input
                      id="add-shift"
                      value={formData.shift || ''}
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
                <Button onClick={handleAdd} className="bg-amber-500 hover:bg-amber-600 text-white">
                  Add Receptionist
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
                <DialogTitle>Delete Receptionist</DialogTitle>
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