import React, { useState } from 'react';
import { AlertTriangle, Phone, PhoneCall, Plus, Save, User } from 'lucide-react';

const EmergencyContact = () => {
  const [contacts, setContacts] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', relationship: '', phone: '' });

  const handleAddContact = (e) => {
    e.preventDefault();
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, newContact]);
      setNewContact({ name: '', relationship: '', phone: '' });
      setIsAdding(false);
    }
  };

  return (
    <div className="container py-5 max-w-4xl mx-auto">
      <div className="mb-5 text-center">
        <div className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-circle p-3 mb-3">
          <AlertTriangle size={40} />
        </div>
        <h1 className="fw-bold text-dark">Emergency Contact</h1>
        <p className="text-muted lead">Access immediate help and manage your trusted contacts.</p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Emergency Services Card */}
        <div className="col-md-10">
          <div className="card border-danger shadow-sm rounded-4 overflow-hidden">
            <div className="card-header bg-danger text-white p-4 border-0">
              <div className="d-flex align-items-center gap-3">
                <AlertTriangle size={28} />
                <h4 className="mb-0 fw-bold">Emergency Services</h4>
              </div>
            </div>
            <div className="card-body p-4 text-center">
              <p className="fw-medium text-danger mb-4 px-md-4" style={{ fontSize: '1.1rem' }}>
                This app does not provide emergency medical services. If you are experiencing a medical emergency, call your local emergency number immediately.
              </p>
              
              <div className="row g-4 justify-content-center mt-2 mb-3">
                {/* Ambulance */}
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-4 border border-danger border-opacity-25 h-100 d-flex flex-column align-items-center justify-content-center">
                    <h5 className="fw-bold text-muted mb-2">Ambulance</h5>
                    <div className="display-4 fw-bold text-dark mb-3">108</div>
                    <a 
                      href="tel:108" 
                      className="btn btn-danger rounded-pill px-4 py-2 fw-bold d-inline-flex align-items-center gap-2 shadow-sm w-100 justify-content-center"
                    >
                      <PhoneCall size={20} />
                      CALL NOW
                    </a>
                  </div>
                </div>

                {/* Police */}
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-4 border border-secondary border-opacity-25 h-100 d-flex flex-column align-items-center justify-content-center">
                    <h5 className="fw-bold text-muted mb-2">Police</h5>
                    <div className="display-4 fw-bold text-dark mb-3">100</div>
                    <a 
                      href="tel:100" 
                      className="btn btn-secondary rounded-pill px-4 py-2 fw-bold d-inline-flex align-items-center gap-2 shadow-sm w-100 justify-content-center"
                    >
                      <PhoneCall size={20} />
                      CALL NOW
                    </a>
                  </div>
                </div>

                {/* Fire */}
                <div className="col-md-4">
                  <div className="p-3 bg-light rounded-4 border border-warning border-opacity-50 h-100 d-flex flex-column align-items-center justify-content-center">
                    <h5 className="fw-bold text-muted mb-2">Fire</h5>
                    <div className="display-4 fw-bold text-dark mb-3">101</div>
                    <a 
                      href="tel:101" 
                      className="btn btn-warning text-dark rounded-pill px-4 py-2 fw-bold d-inline-flex align-items-center gap-2 shadow-sm w-100 justify-content-center"
                    >
                      <PhoneCall size={20} />
                      CALL NOW
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Contacts Section (Optional Feature) */}
        <div className="col-md-10 mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Personal Emergency Contacts</h4>
            {!isAdding && (
              <button 
                className="btn btn-outline-primary rounded-pill d-inline-flex align-items-center gap-2"
                onClick={() => setIsAdding(true)}
              >
                <Plus size={18} /> Add Contact
              </button>
            )}
          </div>

          {isAdding && (
            <div className="card border-0 shadow-sm rounded-4 mb-4 bg-light">
              <div className="card-body p-4">
                <form onSubmit={handleAddContact}>
                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="form-label fw-medium small">Name</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        placeholder="Jane Doe"
                        value={newContact.name}
                        onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-medium small">Relationship</label>
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        placeholder="Spouse / Parent"
                        value={newContact.relationship}
                        onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-medium small">Phone Number</label>
                      <input 
                        type="tel" 
                        className="form-control rounded-3" 
                        placeholder="+1 234 567 8900"
                        value={newContact.phone}
                        onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-12 mt-4 d-flex justify-content-end gap-2">
                      <button 
                        type="button" 
                        className="btn btn-light rounded-pill px-4"
                        onClick={() => setIsAdding(false)}
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary rounded-pill px-4 d-inline-flex align-items-center gap-2">
                        <Save size={18} /> Save Contact
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          )}

          {contacts.length === 0 && !isAdding ? (
            <div className="text-center py-5 bg-light rounded-4 border border-dashed">
              <User size={48} className="text-muted mb-3 opacity-50" />
              <p className="text-muted mb-0">You haven't added any personal emergency contacts yet.</p>
            </div>
          ) : (
            <div className="row g-3">
              {contacts.map((contact, idx) => (
                <div key={idx} className="col-md-6">
                  <div className="card border-0 shadow-sm rounded-4 h-100">
                    <div className="card-body p-4 d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3">
                        <User size={24} />
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="fw-bold mb-1">{contact.name}</h5>
                        {contact.relationship && <p className="text-muted small mb-0">{contact.relationship}</p>}
                      </div>
                      <a href={`tel:${contact.phone}`} className="btn btn-primary rounded-circle p-2 shadow-sm">
                        <Phone size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyContact;
