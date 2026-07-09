import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Search, MessageSquare, UserPlus, HelpCircle, Activity, ShieldAlert } from 'lucide-react';
import AuthService from '../services/AuthService';
import api from '../api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [chatQuery, setChatQuery] = useState("");
  const [chatResponse, setChatResponse] = useState(null);
  const [isChatLoading, setIsChatLoading] = useState(false);

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;
    
    setIsChatLoading(true);
    setChatResponse(null);
    try {
      const res = await api.post('/chat/ask', { query: chatQuery });
      setChatResponse(res.data.answer);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || "An error occurred";
      setChatResponse(`Error: ${errorMsg}`);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="py-2">
      {/* Hero Section */}
      <div className="text-center py-5 mb-4 position-relative">
        <div className="position-absolute top-0 start-0 w-100 h-100 watermark-bg" style={{ zIndex: -1 }}></div>
        <div className="pill-badge mb-4">
          <Sparkles size={16} /> Intelligent Medical Analysis Hub
        </div>
        
        <h1 className="display-5 fw-bold text-dark mb-4" style={{ letterSpacing: '-1px' }}>
          Welcome to the AI Medical Report<br />Assistant
        </h1>
        
        <p className="text-muted fs-5 mb-5 mx-auto" style={{ maxWidth: '700px', lineHeight: '1.6' }}>
          Upload medical reports, generate concise summaries, detect anomalies, and chat with our AI agent to resolve queries instantly.
        </p>
        
        {/* Search Bar */}
        <form className="d-flex align-items-center clinical-input p-2 mx-auto" style={{ maxWidth: '700px' }} onSubmit={handleChatSubmit}>
          <Search className="text-primary ms-3 me-2" size={22} />
          <input 
            type="text" 
            placeholder="Ask AI e.g., 'What does high HbA1c mean?'"
            className="flex-grow-1 bg-transparent border-0 text-dark px-2"
            style={{ outline: 'none', fontSize: '1.05rem' }}
            value={chatQuery}
            onChange={(e) => setChatQuery(e.target.value)}
            disabled={isChatLoading}
          />
          <button type="submit" className="clinical-btn-primary px-4 py-2" disabled={isChatLoading}>
            {isChatLoading ? 'Asking...' : 'Ask Bot'}
          </button>
        </form>

        {chatResponse && (
          <div className="alert alert-primary mt-4 mx-auto text-start shadow-sm position-relative rounded-4" style={{ maxWidth: '700px' }}>
            <button type="button" className="btn-close position-absolute top-0 end-0 m-3" onClick={() => setChatResponse(null)}></button>
            <h5 className="alert-heading d-flex align-items-center gap-2 fw-bold text-primary mb-3">
              <Sparkles size={18} /> AI Response
            </h5>
            <p className="mb-0 text-dark" style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
              {chatResponse}
            </p>
          </div>
        )}
      </div>

      {/* Directory Section */}
      <div className="pulse-divider mb-5"></div>
      
      <div className="mt-5 pt-3">
        <h3 className="fw-bold text-dark mb-1">Explore Medical Directories</h3>
        <p className="text-muted mb-4">Select a directory below to upload reports, view history, or chat with AI.</p>
        
        <div className="row g-4">
          
          {/* Card 1: Upload Reports */}
          <div className="col-md-6 col-lg-4">
            <div className="feature-card clinical-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="feature-icon-wrapper">
                  <UserPlus size={24} />
                </div>
                <span className="card-pill-badge">Analyze</span>
              </div>
              <h4>Upload Reports</h4>
              <p>Upload your PDFs or DOCX files for instant AI-powered medical summarization.</p>
              <Link to="/upload" className="feature-link">
                Open Directory &rarr;
              </Link>
            </div>
          </div>

          {/* Card 2: Report History */}
          <div className="col-md-6 col-lg-4">
            <div className="feature-card clinical-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="feature-icon-wrapper">
                  <Activity size={24} />
                </div>
                <span className="card-pill-badge">History</span>
              </div>
              <h4>Report History</h4>
              <p>Explore your past summaries, key diseases, anomalies, and health recommendations.</p>
              <Link to="/history" className="feature-link">
                Open Directory &rarr;
              </Link>
            </div>
          </div>

          {/* Card 3: Frequently Asked Questions */}
          <div className="col-md-6 col-lg-4">
            <div className="feature-card clinical-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="feature-icon-wrapper">
                  <HelpCircle size={24} />
                </div>
                <span className="card-pill-badge">FAQ Guides</span>
              </div>
              <h4>Frequently Asked Questions</h4>
              <p>Check policies on data privacy, how our AI works, and how to interpret summaries.</p>
              <Link to="/faq" className="feature-link">
                Open Directory &rarr;
              </Link>
            </div>
          </div>

          {/* Card 4: Emergency / Contact */}
          <div className="col-md-6 col-lg-4">
            <div className="feature-card clinical-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="feature-icon-wrapper text-danger bg-danger bg-opacity-10">
                  <ShieldAlert size={24} />
                </div>
                <span className="card-pill-badge text-danger bg-danger bg-opacity-10">Emergency Help</span>
              </div>
              <h4>Contact Registry</h4>
              <p>Get 24/7 emergency numbers, support direct line, and technical assistance.</p>
              <Link to="/directory" className="feature-link">
                Open Directory &rarr;
              </Link>
            </div>
          </div>

          {/* Card 5: AI Chatbot Assistant */}
          <div className="col-md-6 col-lg-4">
            <div className="feature-card clinical-card">
              <div className="d-flex justify-content-between align-items-start mb-2">
                <div className="feature-icon-wrapper text-info bg-info bg-opacity-10">
                  <MessageSquare size={24} />
                </div>
                <span className="card-pill-badge text-info bg-info bg-opacity-10">Conversational AI</span>
              </div>
              <h4>AI Chatbot Assistant</h4>
              <p>Ask natural language questions about your specific medical reports and receive instant answers.</p>
              <Link to="/chat" className="feature-link">
                Open Directory &rarr;
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fab-chat clinical-btn-primary shadow" style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'fixed', bottom: '2rem', right: '2rem', borderRadius: '50%', cursor: 'pointer', zIndex: 1000 }} title="Chat with AI" onClick={() => navigate('/chat')}>
        <MessageSquare size={26} />
      </div>

    </div>
  );
};

export default Dashboard;
