import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, User, Sparkles, MessageSquare, ArrowLeft } from 'lucide-react';
import AuthService from '../services/AuthService';
import api from '../api';

const Chatbot = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your AI Medical Assistant. You can ask me questions about medical terminology, conditions, or request help interpreting summaries. How can I help you today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userQuery = inputMessage.trim();
    setMessages(prev => [...prev, { role: 'user', text: userQuery }]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const res = await api.post('/chat/ask', { query: userQuery });
      setMessages(prev => [...prev, { role: 'ai', text: res.data.answer }]);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "An error occurred";
      setMessages(prev => [...prev, { role: 'ai', text: `Error: ${errorMsg}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 h-100" style={{ maxHeight: 'calc(100vh - 150px)' }}>
      <div className="row justify-content-center h-100">
        <div className="col-12 col-lg-8 col-xl-6 h-100 d-flex flex-column">
          
          {/* Header */}
          <div className="d-flex align-items-center mb-3">
            <button className="btn btn-light rounded-circle p-2 me-3 shadow-sm border-0" onClick={() => navigate('/dashboard')}>
              <ArrowLeft size={20} className="text-secondary" />
            </button>
            <div className="d-flex align-items-center gap-2">
              <div className="bg-info bg-opacity-10 text-info p-2 rounded-3">
                <MessageSquare size={24} />
              </div>
              <div>
                <h4 className="mb-0 fw-bold">AI Assistant</h4>
                <small className="text-success fw-semibold">● Online</small>
              </div>
            </div>
          </div>

          {/* Chat Box */}
          <div className="card shadow-sm border-0 flex-grow-1 rounded-4 overflow-hidden d-flex flex-column" style={{ minHeight: '60vh', maxHeight: '75vh' }}>
            
            {/* Messages Area */}
            <div className="card-body p-4 overflow-auto flex-grow-1 bg-light" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {messages.map((msg, index) => (
                <div key={index} className={`d-flex align-items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  
                  {/* Avatar */}
                  <div className={`p-2 rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-info bg-opacity-10 text-info'}`} style={{ width: '40px', height: '40px' }}>
                    {msg.role === 'user' ? <User size={20} /> : <Sparkles size={20} />}
                  </div>
                  
                  {/* Message Bubble */}
                  <div className={`p-3 rounded-4 shadow-sm ${msg.role === 'user' ? 'bg-primary text-white text-end' : 'bg-white text-dark border'}`} style={{ maxWidth: '80%', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isLoading && (
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-info bg-opacity-10 text-info p-2 rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    <Sparkles size={20} />
                  </div>
                  <div className="p-3 rounded-4 bg-white border text-muted shadow-sm d-flex align-items-center gap-1">
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ animationDelay: '0s' }}></span>
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ animationDelay: '0.2s' }}></span>
                    <span className="spinner-grow spinner-grow-sm text-info" role="status" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="card-footer bg-white border-top-0 p-3 p-md-4">
              <form onSubmit={handleSendMessage} className="position-relative d-flex align-items-center">
                <input 
                  type="text" 
                  className="form-control form-control-lg border-secondary shadow-none pe-5 rounded-pill bg-light" 
                  placeholder="Ask a medical question..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  disabled={isLoading}
                  style={{ fontSize: '1rem', padding: '1rem 1.5rem' }}
                />
                <button 
                  type="submit" 
                  className="btn btn-primary position-absolute rounded-circle p-2 d-flex align-items-center justify-content-center shadow-sm"
                  disabled={isLoading || !inputMessage.trim()}
                  style={{ right: '8px', top: '50%', transform: 'translateY(-50%)', width: '42px', height: '42px' }}
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
