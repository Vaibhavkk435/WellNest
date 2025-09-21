import React from 'react';

function HomePage({ onNavigateToChat }) {
  const handleStartCare = () => {
    alert('Button clicked!');
    if (onNavigateToChat && typeof onNavigateToChat === 'function') {
      onNavigateToChat();
    }
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center', background: '#FFF8E7', minHeight: '100vh' }}>
      <h1 style={{ color: '#374151', marginBottom: '30px' }}>MEGHNA Mental Health Platform</h1>
      <p style={{ color: '#6B7280', marginBottom: '40px', fontSize: '18px' }}>
        Welcome to your gateway to improved mental health. We're here to help you sculpt a stronger, more resilient mind.
      </p>
      
      <button 
        onClick={handleStartCare}
        style={{
          background: 'linear-gradient(135deg, #FFD84D, #FFC107)',
          color: '#374151',
          border: 'none',
          padding: '15px 30px',
          borderRadius: '50px',
          fontWeight: '600',
          fontSize: '16px',
          cursor: 'pointer',
          boxShadow: '0 6px 20px rgba(255, 216, 77, 0.3)',
          transition: 'all 0.3s ease'
        }}
        onMouseOver={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 8px 25px rgba(255, 216, 77, 0.4)';
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 6px 20px rgba(255, 216, 77, 0.3)';
        }}
      >
        Start Care →
      </button>
    </div>
  );
}

export default HomePage;