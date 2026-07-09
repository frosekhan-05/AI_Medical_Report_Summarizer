import React, { useState } from 'react';
import { UploadCloud, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api';
import SummaryCard from './SummaryCard';

const UploadReport = () => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [mode, setMode] = useState('file'); // 'file' or 'text'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      let res;
      if (mode === 'file') {
        if (!file) {
          setError('Please select a file to upload.');
          setLoading(false);
          return;
        }
        const formData = new FormData();
        formData.append('file', file);
        res = await api.post('/report/upload', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        if (!text.trim()) {
          setError('Please enter some text to summarize.');
          setLoading(false);
          return;
        }
        res = await api.post('/report/summarize', text, {
          headers: { 'Content-Type': 'text/plain' }
        });
      }
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data || 'An error occurred while processing the report.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-4">
      <div className="mb-4">
        <h2 className="fw-bold">Upload Medical Report</h2>
        <p className="text-muted">Upload a PDF, DOCX, or paste text to generate an AI summary.</p>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-body p-4">
              <ul className="nav nav-pills mb-4 d-flex bg-light p-1 rounded-pill" id="pills-tab" role="tablist">
                <li className="nav-item flex-fill text-center" role="presentation">
                  <button 
                    className={`nav-link w-100 rounded-pill fw-semibold ${mode === 'file' ? 'active' : 'text-muted'}`} 
                    onClick={() => setMode('file')}
                  >
                    File Upload
                  </button>
                </li>
                <li className="nav-item flex-fill text-center" role="presentation">
                  <button 
                    className={`nav-link w-100 rounded-pill fw-semibold ${mode === 'text' ? 'active' : 'text-muted'}`} 
                    onClick={() => setMode('text')}
                  >
                    Paste Text
                  </button>
                </li>
              </ul>

              {error && (
                <div className="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
                  <AlertCircle size={18} /> {error}
                </div>
              )}

              <form onSubmit={handleUpload}>
                {mode === 'file' ? (
                  <div className="mb-4">
                    <div className="border border-2 border-dashed border-primary border-opacity-25 rounded-4 p-5 text-center bg-light position-relative" style={{ transition: 'all 0.3s' }}>
                      <input 
                        type="file" 
                        className="position-absolute top-0 start-0 w-100 h-100 opacity-0" 
                        style={{ cursor: 'pointer' }}
                        onChange={(e) => setFile(e.target.files[0])}
                        accept=".pdf,.docx,.txt"
                      />
                      <UploadCloud size={48} className="text-primary mb-3" />
                      <h5 className="fw-semibold text-dark mb-1">
                        {file ? file.name : 'Drag & drop or click to upload'}
                      </h5>
                      <p className="text-muted small mb-0">Supports PDF, DOCX, TXT</p>
                    </div>
                  </div>
                ) : (
                  <div className="mb-4">
                    <label className="form-label text-muted fw-semibold">Report Content</label>
                    <textarea 
                      className="form-control bg-light border-0 p-3" 
                      rows="8" 
                      placeholder="Paste the medical report text here..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                    ></textarea>
                  </div>
                )}
                
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <FileText size={20} /> Generate Summary
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="col-lg-7">
          {result ? (
            <SummaryCard report={result} />
          ) : (
            <div className="card shadow-sm border-0 rounded-4 h-100 bg-light d-flex align-items-center justify-content-center p-5 text-center">
              <div>
                <div className="bg-white p-3 rounded-circle d-inline-flex shadow-sm mb-3 text-muted">
                  <FileText size={48} />
                </div>
                <h4 className="fw-bold text-dark">AI Summary</h4>
                <p className="text-muted max-w-md mx-auto">
                  Upload a report on the left to see the AI-generated summary, extracted diseases, medications, and health advice here.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadReport;
