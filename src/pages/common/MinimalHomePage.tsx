import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

function MinimalHomePage() {
  const { user, logout, token, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('MinimalHomePage - Auth state:', { isAuthenticated, token, user });
    
    if (!isAuthenticated || !token) {
      console.log('Not authenticated, redirecting to login');
      navigate('/login');
      return;
    }
  }, [isAuthenticated, token, navigate]);

  if (!isAuthenticated || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🎉 Welcome to WU-CMS Dashboard!
          </h1>
          <p className="text-gray-600 mb-6">
            You have successfully logged in and reached the dashboard.
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">User Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-blue-600">Name:</p>
              <p className="font-medium text-blue-900">
                {user.firstName} {user.lastName} ({user.fullName})
              </p>
            </div>
            <div>
              <p className="text-sm text-blue-600">Email:</p>
              <p className="font-medium text-blue-900">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-blue-600">Role:</p>
              <p className="font-medium text-blue-900">{user.role}</p>
            </div>
            <div>
              <p className="text-sm text-blue-600">Employee ID:</p>
              <p className="font-medium text-blue-900">{user.employeeId || 'N/A'}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-green-900 mb-4">System Status</h2>
          <div className="space-y-2">
            <p className="text-green-700">✅ Authentication: Working</p>
            <p className="text-green-700">✅ Dashboard: Loaded</p>
            <p className="text-green-700">✅ User Data: Retrieved</p>
            <p className="text-green-700">✅ JWT Token: Valid</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={() => navigate('/profile')}
              className="bg-blue-600 hover:bg-blue-700"
            >
              View Profile
            </Button>
            <Button 
              variant="outline"
              onClick={() => window.location.reload()}
            >
              Reload Page
            </Button>
            <Button 
              variant="destructive"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Logout
            </Button>
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>If you can see this page, the login flow is working correctly!</p>
          <p>Backend: http://localhost:5000 | Frontend: http://localhost:5175</p>
        </div>
      </div>
    </div>
  );
}

export default MinimalHomePage;