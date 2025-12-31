import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building2, Plus, Settings, Eye } from 'lucide-react';
import { CreateHospitalDialog, type HospitalFormData } from '../dialogs/CreateHospitalDialog';

function HospitalManagementPage() {
  const [showCreateHospital, setShowCreateHospital] = useState(false);

  const handleCreateHospital = (hospitalData: HospitalFormData) => {
    console.log('Creating hospital:', hospitalData);
    // Here you would send the data to your backend API
    // Example: await createHospital(hospitalData);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hospital & Clinic Management</h1>
          <p className="text-muted-foreground">
            Create, edit, and manage hospitals and clinics in the system
          </p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => setShowCreateHospital(true)}
        >
          <Plus className="h-4 w-4" />
          Create Hospital
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg dark:bg-blue-900">
              <Building2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold">Total Hospitals</h3>
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">2 Active, 1 Maintenance</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg dark:bg-green-900">
              <Eye className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold">Active Hospitals</h3>
              <p className="text-2xl font-bold">2</p>
              <p className="text-sm text-muted-foreground">Currently operational</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 rounded-lg dark:bg-orange-900">
              <Settings className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="font-semibold">Pending Setup</h3>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-muted-foreground">Requires configuration</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Hospital Management Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium">✅ Create & Configure</h4>
            <p className="text-sm text-muted-foreground">
              Add new hospitals or clinics to the system with complete configuration
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Assign Administrators</h4>
            <p className="text-sm text-muted-foreground">
              Assign hospital administrators and manage their access levels
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Monitor Status</h4>
            <p className="text-sm text-muted-foreground">
              Track hospital operational status and performance metrics
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">✅ Manage Configurations</h4>
            <p className="text-sm text-muted-foreground">
              Control hospital-level settings and operational parameters
            </p>
          </div>
        </div>
      </Card>

      {/* Dialog */}
      <CreateHospitalDialog
        open={showCreateHospital}
        onOpenChange={setShowCreateHospital}
        onSubmit={handleCreateHospital}
      />
    </div>
  );
}

export default HospitalManagementPage;