import React from 'react';
import { Mail, Phone, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ContactSupport = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-5 pt-5 border-top border-secondary text-center">
      <h4 className="fw-bold mb-4">Still have questions?</h4>
      <div className="d-flex flex-wrap justify-content-center gap-4 mb-4">
        <div className="d-flex align-items-center gap-2 text-secondary">
          <Mail size={18} className="text-info" />
          <span>support@medicalai.com</span>
        </div>
        <div className="d-flex align-items-center gap-2 text-secondary">
          <Phone size={18} className="text-info" />
          <span>+91-9876543210</span>
        </div>
      </div>
      <button 
        className="btn btn-primary btn-lg rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 shadow-sm animate__animated animate__pulse animate__infinite animate__slower"
        onClick={() => navigate('/chat')}
      >
        <MessageSquare size={20} />
        Chat with AI Assistant
      </button>
      <div className="mt-5 text-muted small">
        Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </div>
    </div>
  );
};

export default ContactSupport;
