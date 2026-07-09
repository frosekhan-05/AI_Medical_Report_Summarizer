import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Hospital, FileText } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section text-center py-5">
        <h1 className="display-4 fw-bold text-primary mb-3">AI Medical Report Summarizer</h1>
        <p className="lead text-muted mb-5 max-w-2xl mx-auto">
          Transform complex medical jargon into easy-to-understand summaries. Get instant insights, identify key diseases, and understand your health better with our advanced AI technology.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/register" className="btn btn-primary btn-lg rounded-pill px-5 shadow">Get Started</Link>
          <Link to="/login" className="btn btn-outline-primary btn-lg rounded-pill px-5">Login</Link>
        </div>
      </div>

      <div className="features-section py-5 mt-5">
        <div className="row g-4 text-center">
          <div className="col-md-3">
            <div className="p-4 bg-light rounded-4 h-100">
              <Hospital size={40} className="text-warning mb-3" />
              <h5 className="fw-bold">Instant Analysis</h5>
              <p className="text-muted small">Upload your report and get a comprehensive summary in seconds.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="p-4 bg-light rounded-4 h-100">
              <FileText size={40} className="text-info mb-3" />
              <h5 className="fw-bold">Clear Summaries</h5>
              <p className="text-muted small">Medical terms translated into plain, understandable language.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="p-4 bg-light rounded-4 h-100">
              <Activity size={40} className="text-danger mb-3" />
              <h5 className="fw-bold">Disease Detection</h5>
              <p className="text-muted small">Automatically identify key diseases and conditions mentioned.</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="p-4 bg-light rounded-4 h-100">
              <Shield size={40} className="text-success mb-3" />
              <h5 className="fw-bold">Secure & Private</h5>
              <p className="text-muted small">Your medical data is protected with enterprise-grade security.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
