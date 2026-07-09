import React from 'react';
import { MessageSquarePlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FloatingAskAI = () => {
  const navigate = useNavigate();

  return (
    <button 
      className="btn btn-primary rounded-circle shadow-lg position-fixed d-flex align-items-center justify-content-center p-0"
      style={{
        width: '60px',
        height: '60px',
        bottom: '30px',
        right: '30px',
        zIndex: 1000
      }}
      onClick={() => navigate('/chat')}
      title="Ask AI Chatbot"
    >
      <MessageSquarePlus size={28} />
    </button>
  );
};

export default FloatingAskAI;
