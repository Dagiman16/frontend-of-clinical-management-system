import React from 'react';
import { useAuthStore } from '@/store/useAuthStore';

function SimpleDashboard() {
  const { user, logout } = useAuthStore();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h1>🎉 Login Successful!</h1>
        <p>Welcome to WU-CMS Dashboard</p>
      </div>
      
      <div style={{ background: '#e7f3ff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>User Information:</h2>
        <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>

      <div style={{ background: '#fff3cd', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>System Status:</h2>
        <p>✅ Authentication: Working</p>
        <p>✅ Dashboard: Loading</p>
        <p>✅ User Data: Retrieved</p>
      </div>

      <button 
        onClick={logout}
        style={{ 
          background: '#dc3545', 
          color: 'white', 
          padding: '10px 20px', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer',
          marginRight: '10px'
        }}
      >
        Logout
      </button>

      <button 
        onClick={() => window.location.reload()}
        style={{ 
          background: '#007bff', 
          color: 'white', 
          padding: '10px 20px', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Reload Page
      </button>

      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        <p>If you can see this page, the login and routing are working correctly.</p>
        <p>The issue might be with the complex dashboard components.</p>
      </div>
    </div>
  );
}

export default SimpleDashboard;