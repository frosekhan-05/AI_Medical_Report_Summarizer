import React from 'react';
import { Phone, Mail, Clock, ShieldAlert, Heart, Building2, Stethoscope, Activity, Truck } from 'lucide-react';

const ContactDirectory = () => {
  return (
    <div className="py-4">
      {/* Header */}
      <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger p-3 rounded-circle mb-3">
          <ShieldAlert size={40} />
        </div>
        <h1 className="fw-bold mb-2">Emergency & Contact Directory</h1>
        <p className="text-muted fs-5 mx-auto" style={{ maxWidth: '600px' }}>
          Get 24/7 access to emergency helplines, hospital networks, and our dedicated technical support team.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Emergency Contacts */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm h-100 rounded-4">
            <div className="card-header bg-danger text-white p-4 border-0" style={{ borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' }}>
              <h4 className="mb-0 fw-bold d-flex align-items-center gap-2">
                <Activity size={24} /> Emergency Contacts
              </h4>
            </div>
            <div className="card-body p-4">
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">🚑</span> Ambulance</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">108</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">🚓</span> Police</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">100</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">🚒</span> Fire</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">101</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">👩</span> Women Helpline</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">181</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">👶</span> Child Helpline</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">1098</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-bottom border-light">
                  <span className="fw-medium text-dark"><span className="me-2">🩸</span> Blood Bank</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">104</span>
                </li>
                <li className="list-group-item px-0 d-flex justify-content-between align-items-center border-0">
                  <span className="fw-medium text-dark"><span className="me-2">🧠</span> Mental Health Helpline</span>
                  <span className="badge bg-danger rounded-pill fs-6 py-2 px-3">14416</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="row g-4 h-100">
            {/* Hospital Support */}
            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 rounded-4">
                <div className="card-header bg-primary text-white p-4 border-0" style={{ borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' }}>
                  <h4 className="mb-0 fw-bold d-flex align-items-center gap-2">
                    <Building2 size={24} /> Hospital Support
                  </h4>
                </div>
                <div className="card-body p-4">
                  <ul className="list-unstyled mb-0">
                    <li className="mb-3 d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-10 text-primary p-2 rounded">
                        <Stethoscope size={20} />
                      </div>
                      <span className="fw-semibold fs-5 text-dark">Apollo Hospitals</span>
                    </li>
                    <li className="mb-3 d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-10 text-primary p-2 rounded">
                        <Heart size={20} />
                      </div>
                      <span className="fw-semibold fs-5 text-dark">Fortis Hospitals</span>
                    </li>
                    <li className="mb-3 d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-10 text-primary p-2 rounded">
                        <Activity size={20} />
                      </div>
                      <span className="fw-semibold fs-5 text-dark">AIIMS</span>
                    </li>
                    <li className="d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-10 text-primary p-2 rounded">
                        <Building2 size={20} />
                      </div>
                      <span className="fw-semibold fs-5 text-dark">Government Hospital</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Support */}
            <div className="col-md-6">
              <div className="card border-0 shadow-sm h-100 rounded-4">
                <div className="card-header bg-dark text-white p-4 border-0" style={{ borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' }}>
                  <h4 className="mb-0 fw-bold d-flex align-items-center gap-2">
                    <Phone size={24} /> Application Support
                  </h4>
                </div>
                <div className="card-body p-4">
                  <div className="mb-4">
                    <p className="text-muted mb-1 text-uppercase fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>Email</p>
                    <div className="d-flex align-items-center gap-2">
                      <Mail size={18} className="text-primary" />
                      <a href="mailto:support@medicalassistant.com" className="fw-semibold text-dark text-decoration-none fs-5">
                        support@medicalassistant.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-muted mb-1 text-uppercase fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>Phone</p>
                    <div className="d-flex align-items-center gap-2">
                      <Phone size={18} className="text-primary" />
                      <span className="fw-semibold text-dark fs-5">+91-9876543210</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-muted mb-1 text-uppercase fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>Available</p>
                    <div className="d-flex align-items-center gap-2">
                      <Clock size={18} className="text-primary" />
                      <span className="fw-semibold text-dark fs-5">24 Hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDirectory;
