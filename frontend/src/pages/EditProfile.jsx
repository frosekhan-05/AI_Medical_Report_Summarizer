import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { User, Mail, Calendar, Phone, Activity } from 'lucide-react';

const EditProfile = () => {
  const { isAuthenticated, updateUserName } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    phoneNumber: ''
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile');
        const data = response.data;
        setFormData({
          name: data.name !== 'Unknown' ? data.name : '',
          email: data.email || '',
          gender: data.gender || '',
          dateOfBirth: data.dateOfBirth || '',
          phoneNumber: data.phoneNumber || ''
        });
      } catch (err) {
        const backendError = err.response?.data?.error;
        setError(backendError || 'Failed to load profile data.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear alerts on typing
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    
    if (!formData.name.trim()) {
      setError('Name is required.');
      setSaving(false);
      return;
    }

    try {
      const response = await api.put('/auth/profile', {
        name: formData.name,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        phoneNumber: formData.phoneNumber
      });
      
      const updatedData = response.data;
      
      // Update Context/LocalStorage
      if (updatedData.name && updatedData.name !== 'Unknown') {
        updateUserName(updatedData.name);
      }
      
      setSuccess('Profile updated successfully! Redirecting...');
      
      setTimeout(() => {
        navigate('/profile');
      }, 1500);

    } catch (err) {
      const backendError = err.response?.data?.error;
      setError(backendError || 'Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="clinical-card p-4">
            <h2 className="fw-bold mb-4 border-bottom pb-3">Edit Profile</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="row g-4">
                <div className="col-md-12">
                  <label className="form-label fw-semibold text-dark">
                    <User size={16} className="me-2 text-primary" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div className="col-md-12">
                  <label className="form-label fw-semibold text-dark">
                    <Mail size={16} className="me-2 text-primary" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control bg-light"
                    name="email"
                    value={formData.email}
                    disabled
                    readOnly
                  />
                  <small className="text-muted">Email address cannot be changed.</small>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">
                    <Activity size={16} className="me-2 text-primary" />
                    Gender
                  </label>
                  <select 
                    className="form-select" 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold text-dark">
                    <Calendar size={16} className="me-2 text-primary" />
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-12">
                  <label className="form-label fw-semibold text-dark">
                    <Phone size={16} className="me-2 text-primary" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="e.g., +1 234 567 8900"
                  />
                </div>
              </div>
              
              <div className="d-flex justify-content-end gap-3 mt-5 pt-3 border-top">
                <button 
                  type="button" 
                  className="btn btn-light px-4" 
                  onClick={() => navigate('/profile')}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary px-4 d-flex align-items-center gap-2"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Saving...
                    </>
                  ) : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
