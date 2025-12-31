import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, User } from 'lucide-react';

interface AddUserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (userData: UserFormData) => void;
}

export interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  hospitalId?: string;
  department?: string;
  employeeId: string;
  licenseNumber?: string;
  specialization?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  isActive: boolean;
  profileImage?: string;
  permissions: string[];
}

const USER_ROLES = [
  { value: 'super_admin', label: 'Super Admin', description: 'Full system access' },
  { value: 'hospital_admin', label: 'Hospital Admin', description: 'Hospital management' },
  { value: 'doctor', label: 'Doctor', description: 'Medical operations' },
  { value: 'nurse', label: 'Nurse', description: 'Patient care' },
  { value: 'receptionist', label: 'Receptionist', description: 'Front desk operations' },
  { value: 'lab_technician', label: 'Lab Technician', description: 'Laboratory operations' },
  { value: 'pharmacist', label: 'Pharmacist', description: 'Pharmacy operations' },
  { value: 'radiologist', label: 'Radiologist', description: 'Radiology operations' },
  { value: 'accountant', label: 'Accountant', description: 'Financial operations' },
];

const PERMISSIONS = [
  'view_patients', 'edit_patients', 'delete_patients',
  'view_appointments', 'edit_appointments', 'delete_appointments',
  'view_medical_records', 'edit_medical_records',
  'view_billing', 'edit_billing',
  'view_reports', 'generate_reports',
  'manage_users', 'manage_departments',
  'system_settings', 'audit_logs'
];

const HOSPITALS = [
  { id: '1', name: 'Woldia University Hospital' },
  { id: '2', name: 'Addis Ababa Medical Center' },
  { id: '3', name: 'Bahir Dar General Hospital' },
];

const DEPARTMENTS = [
  'Emergency', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics',
  'Gynecology', 'Surgery', 'Radiology', 'Laboratory', 'Pharmacy',
  'ICU', 'Oncology', 'Dermatology', 'Psychiatry', 'Ophthalmology'
];

export function AddUserDialog({ open, onOpenChange, onSubmit }: AddUserDialogProps) {
  const [formData, setFormData] = useState<UserFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '',
    hospitalId: '',
    department: '',
    employeeId: '',
    licenseNumber: '',
    specialization: '',
    dateOfBirth: '',
    gender: 'male',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    isActive: true,
    profileImage: '',
    permissions: [],
  });

  const [selectedRole, setSelectedRole] = useState<typeof USER_ROLES[0] | null>(null);

  const handleInputChange = (field: keyof UserFormData, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRoleChange = (roleValue: string) => {
    const role = USER_ROLES.find(r => r.value === roleValue);
    setSelectedRole(role || null);
    handleInputChange('role', roleValue);
    
    // Auto-assign default permissions based on role
    const defaultPermissions = getDefaultPermissions(roleValue);
    handleInputChange('permissions', defaultPermissions);
  };

  const getDefaultPermissions = (role: string): string[] => {
    switch (role) {
      case 'super_admin':
        return PERMISSIONS;
      case 'hospital_admin':
        return ['view_patients', 'edit_patients', 'view_appointments', 'edit_appointments', 'view_reports', 'generate_reports', 'manage_users', 'manage_departments'];
      case 'doctor':
        return ['view_patients', 'edit_patients', 'view_appointments', 'edit_appointments', 'view_medical_records', 'edit_medical_records'];
      case 'nurse':
        return ['view_patients', 'edit_patients', 'view_appointments', 'view_medical_records'];
      case 'receptionist':
        return ['view_patients', 'view_appointments', 'edit_appointments'];
      default:
        return ['view_patients'];
    }
  };

  const handlePermissionChange = (permission: string, checked: boolean) => {
    if (checked) {
      handleInputChange('permissions', [...formData.permissions, permission]);
    } else {
      handleInputChange('permissions', formData.permissions.filter(p => p !== permission));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
    // Reset form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      role: '',
      hospitalId: '',
      department: '',
      employeeId: '',
      licenseNumber: '',
      specialization: '',
      dateOfBirth: '',
      gender: 'male',
      address: '',
      emergencyContact: '',
      emergencyPhone: '',
      isActive: true,
      profileImage: '',
      permissions: [],
    });
    setSelectedRole(null);
  };

  const requiresHospital = selectedRole && !['super_admin'].includes(selectedRole.value);
  const requiresLicense = selectedRole && ['doctor', 'nurse', 'pharmacist', 'lab_technician'].includes(selectedRole.value);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create a new user account with appropriate role and permissions.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Image */}
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20">
              {formData.profileImage ? (
                <AvatarImage src={formData.profileImage} alt="Profile" />
              ) : (
                <AvatarFallback>
                  <User className="w-8 h-8" />
                </AvatarFallback>
              )}
            </Avatar>
            <Button type="button" variant="outline" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload Photo
            </Button>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="e.g., John"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="e.g., Doe"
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
                  placeholder="e.g., john.doe@hospital.com"
                  required
                />
              </div>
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
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Full address"
              />
            </div>
          </div>

          {/* Professional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Professional Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <Select value={formData.role} onValueChange={handleRoleChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {USER_ROLES.map(role => (
                      <SelectItem key={role.value} value={role.value}>
                        <div>
                          <div className="font-medium">{role.label}</div>
                          <div className="text-sm text-muted-foreground">{role.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="employeeId">Employee ID *</Label>
                <Input
                  id="employeeId"
                  value={formData.employeeId}
                  onChange={(e) => handleInputChange('employeeId', e.target.value)}
                  placeholder="e.g., EMP-2024-001"
                  required
                />
              </div>
              {requiresHospital && (
                <div className="space-y-2">
                  <Label htmlFor="hospitalId">Hospital *</Label>
                  <Select value={formData.hospitalId} onValueChange={(value) => handleInputChange('hospitalId', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a hospital" />
                    </SelectTrigger>
                    <SelectContent>
                      {HOSPITALS.map(hospital => (
                        <SelectItem key={hospital.id} value={hospital.id}>
                          {hospital.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {requiresHospital && (
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a department" />
                    </SelectTrigger>
                    <SelectContent>
                      {DEPARTMENTS.map(dept => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {requiresLicense && (
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">License Number</Label>
                  <Input
                    id="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                    placeholder="Professional license number"
                  />
                </div>
              )}
              {selectedRole?.value === 'doctor' && (
                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization</Label>
                  <Input
                    id="specialization"
                    value={formData.specialization}
                    onChange={(e) => handleInputChange('specialization', e.target.value)}
                    placeholder="e.g., Cardiology, Pediatrics"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Emergency Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact Name</Label>
                <Input
                  id="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  placeholder="Contact person name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyPhone">Emergency Contact Phone</Label>
                <Input
                  id="emergencyPhone"
                  value={formData.emergencyPhone}
                  onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                  placeholder="Emergency contact phone"
                />
              </div>
            </div>
          </div>

          {/* Permissions */}
          {selectedRole && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Permissions</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {PERMISSIONS.map(permission => (
                  <div key={permission} className="flex items-center space-x-2">
                    <Checkbox
                      id={permission}
                      checked={formData.permissions.includes(permission)}
                      onCheckedChange={(checked) => handlePermissionChange(permission, checked as boolean)}
                    />
                    <Label htmlFor={permission} className="text-sm">
                      {permission.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Account Status */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => handleInputChange('isActive', checked as boolean)}
            />
            <Label htmlFor="isActive">Account is active</Label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Create User</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}