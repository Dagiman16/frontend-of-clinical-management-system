import { useState, useEffect } from 'react'
import { Search, Plus, Eye, Pencil, Trash2, Filter, Download, Clock, Activity, Users, Star, X, UserCheck } from 'lucide-react'
import { toast } from 'sonner';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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

interface Nurse {
  id: number;
  name: string;
  role: string;
  department: string;
  shift: 'Morning' | 'Evening' | 'Night';
  phone: string;
  email: string;
  experience: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  availability: 'On Duty' | 'Off Duty';
  patientsAssigned?: number;
  rating: number;
  photo?: string;
}



function NursePage() {
  const token = useAuthStore((s) => s.token);
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [shiftFilter, setShiftFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewDialog, setViewDialog] = useState<Nurse | null>(null);
  const [editDialog, setEditDialog] = useState<Nurse | null>(null);
  const [addDialog, setAddDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState<Nurse | null>(null);

  // Fetch nurses from backend
  useEffect(() => {
    const fetchNurses = async () => {
      if (!token) return;
      try {
        setLoading(true);
        const data = await api.nurses.getAll(token);
        // Map backend data to match interface
        const mapped = data.map((n: any) => ({
          id: n._id,
          name: n.name,
          role: n.qualification || 'Staff Nurse',
          department: n.department || 'General',
          shift: n.shift || 'Morning',
          phone: n.phone,
          email: n.email,
          experience: `${n.experience || 0} years`,
          status: n.status || 'Active',
          availability: 'On Duty',
          patientsAssigned: 0,
          rating: 4.5,
          photo: n.profileImage
        }));
        setNurses(mapped);
      } catch (error) {
        console.error('Error fetching nurses:', error);
        toast.error('Failed to load nurses');
      } finally {
        setLoading(false);
      }
    };
    fetchNurses();
  }, [token]);

  const filteredNurses = nurses.filter((nurse) => {
    const matchesSearch = 
      nurse.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      nurse.phone.includes(searchQuery);
    const matchesDept = departmentFilter === 'all' || nurse.department.toLowerCase() === departmentFilter;
    const matchesShift = shiftFilter === 'all' || nurse.shift.toLowerCase() === shiftFilter;
    const matchesStatus = statusFilter === 'all' || nurse.status === statusFilter;
    return matchesSearch && matchesDept && matchesShift && matchesStatus;
  });

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    toast.success(`Exporting nurses list as ${format.toUpperCase()}...`);
  };

  const handleAddNurse = async (nurseData: any) => {
    if (!token) return;
    try {
      await api.nurses.create(token, nurseData);
      toast.success('Nurse added successfully!');
      // Refresh list
      const data = await api.nurses.getAll(token);
      const mapped = data.map((n: any) => ({
        id: n._id,
        name: n.name,
        role: n.qualification || 'Staff Nurse',
        department: n.department || 'General',
        shift: n.shift || 'Morning',
        phone: n.phone,
        email: n.email,
        experience: `${n.experience || 0} years`,
        status: n.status || 'Active',
        availability: 'On Duty',
        patientsAssigned: 0,
        rating: 4.5,
        photo: n.profileImage
      }));
      setNurses(mapped);
      setAddDialog(false);
    } catch (error) {
      toast.error('Failed to add nurse');
    }
  };

  const handleEditNurse = async (id: number, nurseData: any) => {
    if (!token) return;
    try {
      await api.nurses.update(token, id.toString(), nurseData);
      toast.success('Nurse updated successfully!');
      // Refresh list
      const data = await api.nurses.getAll(token);
      const mapped = data.map((n: any) => ({
        id: n._id,
        name: n.name,
        role: n.qualification || 'Staff Nurse',
        department: n.department || 'General',
        shift: n.shift || 'Morning',
        phone: n.phone,
        email: n.email,
        experience: `${n.experience || 0} years`,
        status: n.status || 'Active',
        availability: 'On Duty',
        patientsAssigned: 0,
        rating: 4.5,
        photo: n.profileImage
      }));
      setNurses(mapped);
      setEditDialog(null);
    } catch (error) {
      toast.error('Failed to update nurse');
    }
  };

  const handleDeleteNurse = async (id: number) => {
    if (!token) return;
    if (!confirm('Delete this nurse?')) return;
    try {
      await api.nurses.delete(token, id.toString());
      toast.success('Nurse deleted successfully!');
      setNurses(nurses.filter(n => n.id !== id));
      setDeleteDialog(null);
    } catch (error) {
      toast.error('Failed to delete nurse');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading nurses...</p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Nurses Management</h2>
            <p className="text-sm text-muted-foreground">
              Showing {filteredNurses.length} of {nurses.length} nurses
            </p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" onClick={() => handleExport('pdf')} className="flex-1 sm:flex-none">
              <Download className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('excel')} className="flex-1 sm:flex-none">
              <Download className="w-4 h-4 mr-2" />
              Excel
            </Button>
            
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Nurses</p>
                <h3 className="text-2xl font-bold text-foreground">32</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">On Duty</p>
                <h3 className="text-2xl font-bold text-foreground">24</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Off Duty</p>
                <h3 className="text-2xl font-bold text-foreground">8</h3>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Activity className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">On Leave</p>
                <h3 className="text-2xl font-bold text-foreground">2</h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search nurses by name or phone..."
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
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="icu">ICU</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                  <SelectItem value="pediatrics">Pediatrics</SelectItem>
                  <SelectItem value="surgery">Surgery</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                </SelectContent>
              </Select>
              <Select value={shiftFilter} onValueChange={setShiftFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Shift" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Shifts</SelectItem>
                  <SelectItem value="morning">Morning</SelectItem>
                  <SelectItem value="evening">Evening</SelectItem>
                  <SelectItem value="night">Night</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Nurses Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Nurse</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden md:table-cell">Role & Department</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden lg:table-cell">Contact</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden sm:table-cell">Shift</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground hidden xl:table-cell">Performance</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Status</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredNurses.map((nurse) => (
                  <tr key={nurse.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={nurse.photo} />
                          <AvatarFallback className="bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600">
                            {nurse.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{nurse.name}</p>
                          <p className="text-xs text-muted-foreground">{nurse.experience} exp</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <p className="text-sm font-medium text-foreground">{nurse.role}</p>
                      <p className="text-xs text-muted-foreground">{nurse.department}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">
                      <p>{nurse.phone}</p>
                      <p className="text-xs">{nurse.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm hidden sm:table-cell">
                      <Badge className={`${
                        nurse.shift === 'Morning' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        nurse.shift === 'Evening' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      }`}>
                        {nurse.shift}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 hidden xl:table-cell">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <Users className="w-3 h-3 text-cyan-500" />
                          <span className="text-foreground font-medium">{nurse.patientsAssigned || 0}</span>
                          <span className="text-muted-foreground">patients</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          <span className="text-foreground font-medium">{nurse.rating}</span>
                          <span className="text-muted-foreground">rating</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        <Badge 
                          variant={nurse.status === 'Active' ? 'default' : 'secondary'}
                          className={
                            nurse.status === 'Active' ? 'bg-green-500 hover:bg-green-600' :
                            nurse.status === 'On Leave' ? 'bg-yellow-500 hover:bg-yellow-600' :
                            'bg-gray-500 hover:bg-gray-600'
                          }
                        >
                          {nurse.status}
                        </Badge>
                        <span className={`text-xs font-medium ${
                          nurse.availability === 'On Duty' ? 'text-green-600 dark:text-green-400' :
                          'text-gray-500'
                        }`}>
                          {nurse.availability}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setViewDialog(nurse)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Profile</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-cyan-500 hover:text-cyan-600" onClick={() => setEditDialog(nurse)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Nurse</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500 hover:text-red-600" onClick={() => setDeleteDialog(nurse)}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Nurse</TooltipContent>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* View Profile Dialog */}
        <Dialog open={!!viewDialog} onOpenChange={() => setViewDialog(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Nurse Profile</DialogTitle>
              <DialogDescription>Complete information and shift details</DialogDescription>
            </DialogHeader>
            {viewDialog && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={viewDialog.photo} />
                    <AvatarFallback className="bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 text-2xl">
                      {viewDialog.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground">{viewDialog.name}</h3>
                    <p className="text-muted-foreground">{viewDialog.role} • {viewDialog.experience} experience</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-cyan-500">{viewDialog.department}</Badge>
                      <Badge className={
                        viewDialog.shift === 'Morning' ? 'bg-green-500' :
                        viewDialog.shift === 'Evening' ? 'bg-orange-500' : 'bg-blue-500'
                      }>{viewDialog.shift} Shift</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-8 h-8 text-cyan-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.patientsAssigned || 0}</p>
                        <p className="text-xs text-muted-foreground">Patients Assigned</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                      <div>
                        <p className="text-2xl font-bold text-foreground">{viewDialog.rating}</p>
                        <p className="text-xs text-muted-foreground">Performance Rating</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Contact Information</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">{viewDialog.phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">{viewDialog.email}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-foreground">Current Status</h4>
                  <div className="flex items-center gap-3">
                    <Badge className={
                      viewDialog.status === 'Active' ? 'bg-green-500' :
                      viewDialog.status === 'On Leave' ? 'bg-yellow-500' : 'bg-gray-500'
                    }>{viewDialog.status}</Badge>
                    <Badge variant="outline">{viewDialog.availability}</Badge>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Add/Edit Nurse Dialog */}
        <Dialog open={addDialog || !!editDialog} onOpenChange={() => { setAddDialog(false); setEditDialog(null); }}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editDialog ? 'Edit Nurse' : 'Add New Nurse'}</DialogTitle>
              <DialogDescription>
                {editDialog ? 'Update nurse information' : 'Register a new nurse in the system'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input placeholder="Sarah Johnson" defaultValue={editDialog?.name} />
              </div>
              <div className="space-y-2">
                <Label>Role *</Label>
                <Select defaultValue={editDialog?.role || 'staff'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="head">Head Nurse</SelectItem>
                    <SelectItem value="senior">Senior Nurse</SelectItem>
                    <SelectItem value="staff">Staff Nurse</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department *</Label>
                <Select defaultValue={editDialog?.department || 'general'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="icu">ICU</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="surgery">Surgery</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Shift *</Label>
                <Select defaultValue={editDialog?.shift || 'Morning'}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Morning">Morning (7AM-3PM)</SelectItem>
                    <SelectItem value="Evening">Evening (3PM-11PM)</SelectItem>
                    <SelectItem value="Night">Night (11PM-7AM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Phone Number *</Label>
                <Input placeholder="+1234567890" defaultValue={editDialog?.phone} />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input type="email" placeholder="nurse@hospital.com" defaultValue={editDialog?.email} />
              </div>
              <div className="space-y-2">
                <Label>Experience</Label>
                <Input placeholder="5 years" defaultValue={editDialog?.experience} />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select defaultValue={editDialog?.status || 'Active'}>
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
              <div className="space-y-2 md:col-span-2">
                <Label>Notes (Optional)</Label>
                <Textarea placeholder="Additional notes about the nurse..." rows={3} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => { setAddDialog(false); setEditDialog(null); }}>
                Cancel
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600">
                {editDialog ? 'Update Nurse' : 'Add Nurse'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={!!deleteDialog} onOpenChange={() => setDeleteDialog(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Nurse?</DialogTitle>
              <DialogDescription>
                Are you sure you want to remove {deleteDialog?.name} from the system? 
                This action will archive the nurse's data for historical records.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialog(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={() => deleteDialog && handleDeleteNurse(deleteDialog.id)}>
                Delete Nurse
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}

export default NursePage
