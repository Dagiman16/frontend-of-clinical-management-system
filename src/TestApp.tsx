// Simple test component to debug blank page issue
import React from 'react';

function TestApp() {
  console.log('TestApp is rendering');
  
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#333' }}>🚀 WU-CMS Test App</h1>
      <p style={{ color: '#666' }}>If you can see this, React is working!</p>
      
      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px',
        marginTop: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2>Debug Information</h2>
        <ul>
          <li>✅ React is rendering</li>
          <li>✅ CSS styles are working</li>
          <li>✅ JavaScript is executing</li>
          <li>Server: http://localhost:5175</li>
        </ul>
        
        <button 
          onClick={() => alert('Button works!')}
          style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          Test Button
        </button>
      </div>
    </div>
  );
}

export default TestApp;