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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Edit, Trash2, Shield, Users } from 'lucide-react';

interface ManageRolesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  isSystemRole: boolean;
  createdAt: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

const PERMISSIONS: Permission[] = [
  // Patient Management
  { id: 'patients.view', name: 'View Patients', description: 'View patient information', category: 'Patient Management' },
  { id: 'patients.create', name: 'Create Patients', description: 'Add new patients', category: 'Patient Management' },
  { id: 'patients.edit', name: 'Edit Patients', description: 'Modify patient information', category: 'Patient Management' },
  { id: 'patients.delete', name: 'Delete Patients', description: 'Remove patient records', category: 'Patient Management' },
  
  // Appointments
  { id: 'appointments.view', name: 'View Appointments', description: 'View appointment schedules', category: 'Appointments' },
  { id: 'appointments.create', name: 'Create Appointments', description: 'Schedule new appointments', category: 'Appointments' },
  { id: 'appointments.edit', name: 'Edit Appointments', description: 'Modify appointments', category: 'Appointments' },
  { id: 'appointments.delete', name: 'Cancel Appointments', description: 'Cancel appointments', category: 'Appointments' },
  
  // Medical Records
  { id: 'medical_records.view', name: 'View Medical Records', description: 'Access medical records', category: 'Medical Records' },
  { id: 'medical_records.create', name: 'Create Medical Records', description: 'Add medical records', category: 'Medical Records' },
  { id: 'medical_records.edit', name: 'Edit Medical Records', description: 'Modify medical records', category: 'Medical Records' },
  
  // Billing & Finance
  { id: 'billing.view', name: 'View Billing', description: 'View billing information', category: 'Billing & Finance' },
  { id: 'billing.create', name: 'Create Bills', description: 'Generate bills', category: 'Billing & Finance' },
  { id: 'billing.edit', name: 'Edit Bills', description: 'Modify billing information', category: 'Billing & Finance' },
  { id: 'payments.process', name: 'Process Payments', description: 'Handle payment processing', category: 'Billing & Finance' },
  
  // Reports & Analytics
  { id: 'reports.view', name: 'View Reports', description: 'Access system reports', category: 'Reports & Analytics' },
  { id: 'reports.generate', name: 'Generate Reports', description: 'Create custom reports', category: 'Reports & Analytics' },
  { id: 'analytics.view', name: 'View Analytics', description: 'Access analytics dashboard', category: 'Reports & Analytics' },
  
  // User Management
  { id: 'users.view', name: 'View Users', description: 'View user accounts', category: 'User Management' },
  { id: 'users.create', name: 'Create Users', description: 'Add new users', category: 'User Management' },
  { id: 'users.edit', name: 'Edit Users', description: 'Modify user accounts', category: 'User Management' },
  { id: 'users.delete', name: 'Delete Users', description: 'Remove user accounts', category: 'User Management' },
  
  // System Administration
  { id: 'system.settings', name: 'System Settings', description: 'Modify system configuration', category: 'System Administration' },
  { id: 'system.backup', name: 'System Backup', description: 'Perform system backups', category: 'System Administration' },
  { id: 'audit.logs', name: 'Audit Logs', description: 'Access audit logs', category: 'System Administration' },
  { id: 'security.manage', name: 'Security Management', description: 'Manage security settings', category: 'System Administration' },
];

const SAMPLE_ROLES: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    description: 'Full system access with all permissions',
    permissions: PERMISSIONS.map(p => p.id),
    userCount: 2,
    isSystemRole: true,
    createdAt: '2024-01-01'
  },
  {
    id: '2',
    name: 'Hospital Admin',
    description: 'Hospital management and operations',
    permissions: ['patients.view', 'patients.create', 'patients.edit', 'appointments.view', 'appointments.create', 'appointments.edit', 'reports.view', 'reports.generate', 'users.view', 'users.create', 'users.edit'],
    userCount: 8,
    isSystemRole: true,
    createdAt: '2024-01-01'
  },
  {
    id: '3',
    name: 'Doctor',
    description: 'Medical operations and patient care',
    permissions: ['patients.view', 'patients.create', 'patients.edit', 'appointments.view', 'appointments.create', 'appointments.edit', 'medical_records.view', 'medical_records.create', 'medical_records.edit'],
    userCount: 156,
    isSystemRole: true,
    createdAt: '2024-01-01'
  },
  {
    id: '4',
    name: 'Nurse',
    description: 'Patient care and basic medical operations',
    permissions: ['patients.view', 'patients.edit', 'appointments.view', 'medical_records.view', 'medical_records.create'],
    userCount: 234,
    isSystemRole: true,
    createdAt: '2024-01-01'
  },
  {
    id: '5',
    name: 'Receptionist',
    description: 'Front desk operations and appointment management',
    permissions: ['patients.view', 'patients.create', 'appointments.view', 'appointments.create', 'appointments.edit', 'billing.view'],
    userCount: 45,
    isSystemRole: false,
    createdAt: '2024-01-01'
  }
];

export function ManageRolesDialog({ open, onOpenChange }: ManageRolesDialogProps) {
  const [roles, setRoles] = useState<Role[]>(SAMPLE_ROLES);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  const handleCreateRole = () => {
    const role: Role = {
      id: Date.now().toString(),
      name: newRole.name,
      description: newRole.description,
      permissions: newRole.permissions,
      userCount: 0,
      isSystemRole: false,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setRoles([...roles, role]);
    setNewRole({ name: '', description: '', permissions: [] });
    setIsCreating(false);
  };

  const handleEditRole = (role: Role) => {
    setSelectedRole(role);
    setNewRole({
      name: role.name,
      description: role.description,
      permissions: role.permissions
    });
  };

  const handleUpdateRole = () => {
    if (selectedRole) {
      setRoles(roles.map(role => 
        role.id === selectedRole.id 
          ? { ...role, name: newRole.name, description: newRole.description, permissions: newRole.permissions }
          : role
      ));
      setSelectedRole(null);
      setNewRole({ name: '', description: '', permissions: [] });
    }
  };

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter(role => role.id !== roleId));
  };

  const handlePermissionToggle = (permissionId: string) => {
    if (newRole.permissions.includes(permissionId)) {
      setNewRole({
        ...newRole,
        permissions: newRole.permissions.filter(p => p !== permissionId)
      });
    } else {
      setNewRole({
        ...newRole,
        permissions: [...newRole.permissions, permissionId]
      });
    }
  };

  const groupedPermissions = PERMISSIONS.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage System Roles</DialogTitle>
          <DialogDescription>
            Create, edit, and manage user roles and their permissions across the system.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="roles" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="roles">Roles Overview</TabsTrigger>
            <TabsTrigger value="create">Create/Edit Role</TabsTrigger>
          </TabsList>

          <TabsContent value="roles" className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold">System Roles</h3>
                <p className="text-sm text-muted-foreground">Manage roles and their permissions</p>
              </div>
              <Button onClick={() => { setIsCreating(true); setSelectedRole(null); }}>
                <Plus className="w-4 h-4 mr-2" />
                Create Role
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map(role => (
                <Card key={role.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{role.name}</CardTitle>
                      <div className="flex gap-1">
                        {role.isSystemRole && (
                          <Badge variant="secondary" className="text-xs">
                            <Shield className="w-3 h-3 mr-1" />
                            System
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4" />
                        <span>{role.userCount} users</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {role.permissions.length} permissions
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" onClick={() => handleEditRole(role)}>
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        {!role.isSystemRole && (
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleDeleteRole(role.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-3 h-3 mr-1" />
                            Delete
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="create" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">
                {selectedRole ? 'Edit Role' : 'Create New Role'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {selectedRole ? 'Modify role details and permissions' : 'Define a new role with specific permissions'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Role Details */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Role Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="roleName">Role Name *</Label>
                      <Input
                        id="roleName"
                        value={newRole.name}
                        onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                        placeholder="e.g., Lab Technician"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="roleDescription">Description *</Label>
                      <Textarea
                        id="roleDescription"
                        value={newRole.description}
                        onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                        placeholder="Brief description of the role..."
                        rows={3}
                      />
                    </div>
                    <div className="pt-4">
                      <p className="text-sm font-medium">Selected Permissions: {newRole.permissions.length}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {newRole.permissions.slice(0, 5).map(permId => {
                          const perm = PERMISSIONS.find(p => p.id === permId);
                          return perm ? (
                            <Badge key={permId} variant="secondary" className="text-xs">
                              {perm.name}
                            </Badge>
                          ) : null;
                        })}
                        {newRole.permissions.length > 5 && (
                          <Badge variant="secondary" className="text-xs">
                            +{newRole.permissions.length - 5} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Permissions */}
              <div className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Permissions</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Select the permissions for this role
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {Object.entries(groupedPermissions).map(([category, permissions]) => (
                        <div key={category}>
                          <h4 className="font-medium text-sm mb-2">{category}</h4>
                          <div className="space-y-2 ml-4">
                            {permissions.map(permission => (
                              <div key={permission.id} className="flex items-start space-x-2">
                                <Checkbox
                                  id={permission.id}
                                  checked={newRole.permissions.includes(permission.id)}
                                  onCheckedChange={() => handlePermissionToggle(permission.id)}
                                />
                                <div className="grid gap-1.5 leading-none">
                                  <Label htmlFor={permission.id} className="text-sm font-medium">
                                    {permission.name}
                                  </Label>
                                  <p className="text-xs text-muted-foreground">
                                    {permission.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSelectedRole(null);
                  setNewRole({ name: '', description: '', permissions: [] });
                }}
              >
                Cancel
              </Button>
              <Button 
                onClick={selectedRole ? handleUpdateRole : handleCreateRole}
                disabled={!newRole.name || !newRole.description}
              >
                {selectedRole ? 'Update Role' : 'Create Role'}
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}