# Reception/Front Desk Module

## Overview
The Reception module provides comprehensive patient flow management capabilities for front desk staff. This module focuses on patient registration, appointment booking, check-in/check-out processes, and insurance verification.

## Features

### 🏥 Dashboard Overview
- Real-time statistics for today's appointments, checked-in patients, waiting patients, and new registrations
- Quick access to all reception functions
- Interactive widgets for appointments, check-ins, insurance verification, and quick actions

### 👥 Patient Management
- **Patient Registration**: Complete patient registration with personal, contact, emergency contact, and insurance information
- **Patient Search**: Advanced search functionality by name, phone, email, or medical record number
- **Patient Details**: Comprehensive patient information display with edit and action capabilities

### 📅 Appointment Management
- **Appointment Booking**: Schedule new appointments with patient selection, provider selection, and appointment details
- **Today's Appointments**: View and manage today's appointment schedule
- **Appointment Status Tracking**: Track appointment status from scheduled to completed

### 🚪 Check-In/Check-Out Process
- **Patient Check-In**: Manage patient arrivals and waiting room flow
- **Room Assignment**: Assign patients to examination rooms
- **Check-Out Process**: Complete patient departure with notes and follow-up instructions
- **Waiting Time Tracking**: Monitor patient waiting times

### 🛡️ Insurance Verification
- **Insurance Status Tracking**: Monitor insurance verification status for all appointments
- **Copay Collection**: Track and collect patient copayments
- **Insurance Provider Management**: Support for multiple insurance providers
- **Verification Workflow**: Streamlined process for verifying coverage and benefits

### ⚡ Quick Actions
- Emergency check-in for urgent cases
- Quick patient search and registration
- Insurance verification shortcuts
- Daily reports access
- Patient communication tools

## Components Structure

```
src/pages/reception/
├── ReceptionistMainDashboard.tsx     # Main dashboard with sidebar navigation
├── components/
│   ├── ReceptionistOverview.tsx      # Dashboard overview with statistics
│   ├── TodayAppointments.tsx         # Today's appointment management
│   ├── PatientCheckIn.tsx            # Check-in/check-out management
│   ├── QuickActions.tsx              # Quick action buttons and shortcuts
│   ├── InsuranceVerification.tsx     # Insurance verification workflow
│   ├── PatientRegistration.tsx       # New patient registration form
│   ├── AppointmentBooking.tsx        # Appointment scheduling form
│   └── PatientSearch.tsx             # Patient search and management
├── hooks/
│   └── useReceptionData.ts           # Data management hook with mock data
├── types/
│   └── index.ts                      # TypeScript type definitions
└── README.md                         # This documentation
```

## Key Features

### Interactive Forms
- Comprehensive validation for all input fields
- Real-time error feedback
- Auto-complete and search functionality
- Mobile-responsive design

### Mock Data Integration
- Complete mock data for testing and demonstration
- Realistic patient, appointment, and insurance data
- Simulated API responses with proper delays

### Role-Based Access
- Receptionist-specific navigation and features
- Appropriate permissions and access levels
- Integration with authentication system

### Responsive Design
- Mobile-first responsive design
- Collapsible sidebar for mobile devices
- Touch-friendly interface elements

## Usage

### Login Credentials
- **Email**: `receptionist@wu-cms.com`
- **Password**: `password`

### Navigation
The receptionist dashboard includes the following main sections:
1. **Dashboard** - Overview and statistics
2. **Patient Registration** - Register new patients
3. **Appointment Booking** - Schedule appointments
4. **Patient Search** - Find and manage patient records
5. **Today's Appointments** - Manage daily schedule
6. **Check-In/Check-Out** - Patient flow management
7. **Insurance Verification** - Verify coverage and collect copays

### Workflow Examples

#### New Patient Registration
1. Click "Patient Registration" in sidebar
2. Fill out personal information (required fields marked with *)
3. Add contact and address information
4. Enter emergency contact details
5. Add insurance information if available
6. Submit to register patient

#### Appointment Booking
1. Click "Appointment Booking" in sidebar
2. Search and select existing patient
3. Choose appointment date and time
4. Select department and doctor
5. Enter appointment details and reason
6. Verify insurance and copay information
7. Submit to book appointment

#### Patient Check-In
1. Navigate to "Check-In/Check-Out"
2. Find patient in waiting list
3. Click "Manage" to update status
4. Assign room if needed
5. Track waiting time and status
6. Process check-out when appointment is complete

## Technical Details

### State Management
- Uses React hooks for local state management
- Custom hook `useReceptionData` for data operations
- Integration with global auth store

### Data Flow
- Mock API responses simulate real backend integration
- Proper error handling and loading states
- Form validation and user feedback

### Styling
- Tailwind CSS for responsive design
- shadcn/ui components for consistent UI
- Dark/light theme support
- Custom color schemes for different status types

## Future Enhancements
- Real-time notifications for appointment changes
- Integration with payment processing
- Advanced reporting and analytics
- Multi-language support
- Print functionality for forms and receipts
- Integration with electronic health records (EHR)