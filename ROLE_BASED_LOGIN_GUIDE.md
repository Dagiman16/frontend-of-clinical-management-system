# Role-Based Dashboard Login Guide

## Available Test Credentials

All users use the password: `password`

### System Administrator
- **Email:** `admin@wu-cms.com`
- **Role:** System Admin
- **Dashboard:** SuperAdminDashboard (System management features)

### Hospital Administrator  
- **Email:** `hospital.admin@wu-cms.com`
- **Role:** Hospital Admin
- **Dashboard:** SuperAdminDashboard (Hospital management features)

### Doctor
- **Email:** `doctor@wu-cms.com`
- **Role:** Doctor
- **Dashboard:** DoctorMainDashboard (Patient care, appointments, medical records)

### Nurse
- **Email:** `nurse@wu-cms.com`
- **Role:** Nurse
- **Dashboard:** NurseMainDashboard (Patient care, vitals, medication administration)

### Receptionist
- **Email:** `receptionist@wu-cms.com`
- **Role:** Receptionist
- **Dashboard:** ReceptionistMainDashboard (Patient registration, appointments, check-in)

### Lab Technician
- **Email:** `lab@wu-cms.com`
- **Role:** Lab Technician
- **Dashboard:** LabMainDashboard (Lab tests, equipment, results)

### Pharmacist
- **Email:** `pharmacist@wu-cms.com`
- **Role:** Pharmacist
- **Dashboard:** PharmacyMainDashboard (Drug inventory, prescriptions, dispensing)

### Accountant/Billing Officer
- **Email:** `accountant@wu-cms.com`
- **Role:** Accountant
- **Dashboard:** BillingMainDashboard (Billing, invoices, payments, financial reports)

### Patient
- **Email:** `patient@wu-cms.com`
- **Role:** Patient
- **Dashboard:** PatientMainDashboard (Medical history, appointments, prescriptions)

## How It Works

1. **Login Process:** Users enter their role-specific email and the common password "password"
2. **Authentication:** The system validates credentials against the mock user database
3. **Role Detection:** After successful login, the system reads the user's role from their profile
4. **Dashboard Routing:** Based on the role, users are automatically redirected to their specific dashboard:
   - Each role has a dedicated dashboard with role-appropriate features
   - No manual navigation needed - automatic routing based on user role
   - Role-specific UI components and functionality

## Testing Different Roles

To test the role-based dashboard system:

1. **Logout** if currently logged in
2. **Login** with any of the email addresses above using password "password"
3. **Observe** that you're automatically taken to the role-specific dashboard
4. **Repeat** with different role credentials to see different dashboards

## Dashboard Features by Role

- **System/Hospital Admin:** User management, system configuration, hospital oversight
- **Doctor:** Patient management, appointment scheduling, medical records
- **Nurse:** Patient care tasks, vital signs, medication tracking
- **Receptionist:** Patient registration, appointment booking, check-in/out
- **Lab Technician:** Test management, equipment status, result reporting
- **Pharmacist:** Inventory management, prescription processing, drug dispensing
- **Accountant/Billing Officer:** Financial management, billing, invoices, payments
- **Patient:** Personal health portal, appointments, medical history

Each dashboard is tailored to the specific workflow and responsibilities of that role.