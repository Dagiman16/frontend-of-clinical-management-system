import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';

interface CreateHospitalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (hospitalData: HospitalFormData) => void;
}

export interface HospitalFormData {
  name: string;
  type: 'hospital' | 'clinic' | 'medical_center';
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  website?: string;
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  departments: string[];
  capacity: number;
  description?: string;
  licenseNumber: string;
  establishedYear: number;
}

const DEPARTMENT_OPTIONS = [
  'Emergency', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
  'Gynecology', 'Surgery', 'Radiology', 'Laboratory', 'Pharmacy',
  'ICU', 'Oncology', 'Dermatology', 'Psychiatry', 'Ophthalmology'
];

export function CreateHospitalDialog({ open, onOpenChange, onSubmit }: CreateHospitalDialogProps) {
  const [formData, setFormData] = useState<HospitalFormData>({
    name: '',
    type: 'hospital',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: '',
    website: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    departments: [],
    capacity: 0,
    description: '',
    licenseNumber: '',
    establishedYear: new Date().getFullYear(),
  });

  const [newDepartment, setNewDepartment] = useState('');

  const handleInputChange = (field: keyof HospitalFormData, value: string | number | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addDepartment = (department: string) => {
    if (department && !formData.departments.includes(department)) {
      handleInputChange('departments', [...formData.departments, department]);
    }
    setNewDepartment('');
  };

  const removeDepartment = (department: string) => {
    handleInputChange('departments', formData.departments.filter(d => d !== department));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
    // Reset form
    setFormData({
      name: '',
      type: 'hospital',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      phone: '',
      email: '',
      website: '',
      adminName: '',
      adminEmail: '',
      adminPhone: '',
      departments: [],
      capacity: 0,
      description: '',
      licenseNumber: '',
      establishedYear: new Date().getFullYear(),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Hospital/Clinic</DialogTitle>
          <DialogDescription>
            Add a new healthcare facility to the system with complete configuration.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Facility Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Woldia University Hospital"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Facility Type *</Label>
                <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hospital">Hospital</SelectItem>
                    <SelectItem value="clinic">Clinic</SelectItem>
                    <SelectItem value="medical_center">Medical Center</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">License Number *</Label>
                <Input
                  id="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                  placeholder="e.g., HL-2024-001"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="establishedYear">Established Year</Label>
                <Input
                  id="establishedYear"
                  type="number"
                  value={formData.establishedYear}
                  onChange={(e) => handleInputChange('establishedYear', parseInt(e.target.value))}
                  min="1900"
                  max={new Date().getFullYear()}
                />
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Location Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Street address"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g., Woldia"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State/Region *</Label>
                <Input
                  id="state"
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  placeholder="e.g., Amhara"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="zipCode">ZIP/Postal Code</Label>
                <Input
                  id="zipCode"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  placeholder="e.g., 12345"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="e.g., +251-911-123456"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="e.g., info@woldiahosp.edu.et"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website (Optional)</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  placeholder="e.g., https://woldiahosp.edu.et"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="capacity">Bed Capacity</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => handleInputChange('capacity', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 200"
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Administrator Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Administrator Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adminName">Administrator Name *</Label>
                <Input
                  id="adminName"
                  value={formData.adminName}
                  onChange={(e) => handleInputChange('adminName', e.target.value)}
                  placeholder="e.g., Dr. John Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminEmail">Administrator Email *</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => handleInputChange('adminEmail', e.target.value)}
                  placeholder="e.g., admin@woldiahosp.edu.et"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="adminPhone">Administrator Phone *</Label>
                <Input
                  id="adminPhone"
                  value={formData.adminPhone}
                  onChange={(e) => handleInputChange('adminPhone', e.target.value)}
                  placeholder="e.g., +251-911-654321"
                  required
                />
              </div>
            </div>
          </div>

          {/* Departments */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Departments</h3>
            <div className="space-y-2">
              <Label>Add Departments</Label>
              <div className="flex gap-2">
                <Select value={newDepartment} onValueChange={setNewDepartment}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select a department" />
                  </SelectTrigger>
                  <SelectContent>
                    {DEPARTMENT_OPTIONS.filter(dept => !formData.departments.includes(dept)).map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="button"
                  onClick={() => addDepartment(newDepartment)}
                  disabled={!newDepartment}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.departments.map(dept => (
                  <Badge key={dept} variant="secondary" className="flex items-center gap-1">
                    {dept}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => removeDepartment(dept)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Brief description of the facility..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Hospital</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}