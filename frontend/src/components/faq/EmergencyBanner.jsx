import React from 'react';
import { AlertTriangle } from 'lucide-react';

const EmergencyBanner = () => {
  return (
    <div 
      className="p-3 mb-4 rounded d-flex align-items-start gap-3 shadow-sm"
      style={{
        backgroundColor: 'rgba(239, 68, 68, 0.1)', // Subtle tinted red background
        borderLeft: '4px solid #ef4444' // Solid bright red left border
      }}
    >
      <AlertTriangle 
        className="flex-shrink-0 mt-1" 
        size={24} 
        color="#ef4444" // Full opacity bright red
      />
      <div>
        <h6 
          className="fw-bold mb-1"
          style={{ color: '#fca5a5' }} // Bright coral for high contrast title
        >
          🚨 Emergency Notice
        </h6>
        <p 
          className="mb-0 small" 
          style={{ 
            color: '#f1f1f1', // Off-white for high legibility 
            opacity: 1 // Full opacity override
          }}
        >
          This AI does not replace professional medical advice. If you are experiencing chest pain, severe bleeding, difficulty breathing, or another medical emergency, contact your local emergency services or go to the nearest hospital immediately.
        </p>
      </div>
    </div>
  );
};

export default EmergencyBanner;
