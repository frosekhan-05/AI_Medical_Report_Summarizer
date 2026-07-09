import React, { useEffect, useState } from 'react';
import { Clock, FileText, Trash2, Download } from 'lucide-react';
import api from '../api';

const History = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const res = await api.get('/report/history');
      setReports(res.data);
    } catch (err) {
      setError('Failed to fetch report history.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await api.delete(`/report/${id}`);
        setReports(reports.filter((r) => r.id !== id));
      } catch (err) {
        alert('Failed to delete report.');
      }
    }
  };

  const handleDownload = async (id) => {
    try {
      const res = await api.get(`/report/download/${id}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report_summary_${id}.txt`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download report.');
    }
  };

  return (
    <div className="py-4">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="bg-primary text-white p-3 rounded-circle shadow-sm">
          <Clock size={28} />
        </div>
        <div>
          <h2 className="fw-bold mb-0">Report History</h2>
          <p className="text-muted mb-0">View and manage your past medical summaries.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center p-5 bg-white shadow-sm rounded-4 border-dashed border-2 border-primary border-opacity-25">
          <FileText size={48} className="text-muted mb-3" />
          <h5 className="fw-bold">No history available</h5>
          <p className="text-muted">You haven't uploaded any medical reports yet.</p>
        </div>
      ) : (
        <div className="row g-4">
          {reports.map((report) => (
            <div className="col-12" key={report.id}>
              <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="card-body p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-4">
                  <div className="d-flex gap-4 align-items-start">
                    <div className="bg-light text-primary p-3 rounded-circle d-none d-sm-block">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1">{report.title}</h5>
                      <p className="text-muted small mb-2 d-flex align-items-center gap-1">
                        <Clock size={14} /> {new Date(report.createdAt).toLocaleString()}
                      </p>
                      <div className="row g-2 mt-2">
                        <div className="col-12 col-sm-auto">
                          <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 rounded-pill px-3 py-2 fw-medium">
                            Disease: {report.disease || 'None'}
                          </span>
                        </div>
                        <div className="col-12 col-sm-auto">
                          <span className="badge bg-info bg-opacity-10 text-info border border-info border-opacity-25 rounded-pill px-3 py-2 fw-medium">
                            Meds: {report.medications ? 'Extracted' : 'None'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-2 ms-md-auto align-self-start align-self-md-center">
                    <button 
                      onClick={() => handleDownload(report.id)} 
                      className="btn btn-outline-primary rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2"
                    >
                      <Download size={16} /> <span className="d-none d-sm-inline">Export</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(report.id)} 
                      className="btn btn-outline-danger rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2"
                    >
                      <Trash2 size={16} /> <span className="d-none d-sm-inline">Delete</span>
                    </button>
                  </div>
                </div>
                <div className="card-footer bg-light border-0 p-4">
                  <h6 className="fw-bold mb-2">Summary</h6>
                  <p className="mb-0 text-dark" style={{ whiteSpace: 'pre-wrap' }}>{report.summary}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
