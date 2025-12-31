import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, UserPlus, Shield, Settings } from 'lucide-react';
import { AddUserDialog, type UserFormData } from '../dialogs/AddUserDialog';
import { ManageRolesDialog } from '../dialogs/ManageRolesDialog';

function UserRoleManagementPage() {
  const [showAddUser, setShowAddUser] = useState(false);
  const [showManageRoles, setShowManageRoles] = useState(false);

  const systemRoles = [
    { name: 'Super Admin', users: 2, permissions: 'Full System Access', color: 'bg-purple-100 text-purple-800' },
    { name: 'Hospital Admin', users: 8, permissions: 'Hospital Management', color: 'bg-blue-100 text-blue-800' },
    { name: 'Doctor', users: 156, permissions: 'Medical Operations', color: 'bg-green-100 text-green-800' },
    { name: 'Nurse', users: 234, permissions: 'Patient Care', color: 'bg-purple-100 text-purple-800' },
    { name: 'Receptionist', users: 45, permissions: 'Front Desk Operations', color: 'bg-orange-100 text-orange-800' },
  ];

  const handleAddUser = (userData: UserFormData) => {
    console.log('Adding user:', userData);
    // Here you would send the data to your backend API
    // Example: await createUser(userData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User & Role Management</h1>
          <p className="text-muted-foreground">
            Create system-wide roles and manage user permissions across all hospitals
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={() => setShowManageRoles(true)}
          >
            <UserPlus className="h-4 w-4" />
            Create Role
          </Button>
          <Button 
            className="flex items-center gap-2"
            onClick={() => setShowAddUser(true)}
          >
            <Users className="h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900">
              <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold">Total Users</h3>
              <p className="text-2xl font-bold">445</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900">
              <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold">System Roles</h3>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg dark:bg-purple-900">
              <UserPlus className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold">Active Users</h3>
              <p className="text-2xl font-bold">398</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 rounded-lg dark:bg-orange-900">
              <Settings className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Pending Approvals</h3>
              <p className="text-2xl font-bold">12</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">System Roles</h3>
        <div className="space-y-4">
          {systemRoles.map((role, index) => (
            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <Badge className={role.color}>{role.name}</Badge>
                <div>
                  <p className="font-medium">{role.users} users</p>
                  <p className="text-sm text-muted-foreground">{role.permissions}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setShowManageRoles(true)}
                >
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => setShowManageRoles(true)}
                >
                  Permissions
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Role Management Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Create System Roles</h4>
            <p className="text-sm text-muted-foreground">
              Define roles like Doctor, Nurse, Receptionist, Lab Tech with specific permissions
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Assign to Hospital Admins</h4>
            <p className="text-sm text-muted-foreground">
              Hospital admins can assign these roles to their staff members
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Control Permissions</h4>
            <p className="text-sm text-muted-foreground">
              Define what each role can view, edit, or delete in the system
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Cross-Hospital Management</h4>
            <p className="text-sm text-muted-foreground">
              Manage users and roles across all hospitals in the system
            </p>
          </div>
        </div>
      </Card>

      {/* Dialogs */}
      <AddUserDialog
        open={showAddUser}
        onOpenChange={setShowAddUser}
        onSubmit={handleAddUser}
      />
      
      <ManageRolesDialog
        open={showManageRoles}
        onOpenChange={setShowManageRoles}
      />
    </div>
  );
}

export default UserRoleManagementPage;