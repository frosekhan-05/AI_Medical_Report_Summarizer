import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, Phone, Activity, Clock } from 'lucide-react';
import api from '../api';

const ProfilePage = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.get('/auth/profile');
        setProfileData(response.data);
      } catch (err) {
        const backendError = err.response?.data?.error;
        setError(backendError || 'Failed to load profile data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, navigate]);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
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

  if (error || !profileData) {
    return (
      <div className="alert alert-danger mx-auto mt-4" style={{ maxWidth: '600px' }}>
        {error || 'Profile not found.'}
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="clinical-card p-4">
            <div className="d-flex flex-column flex-sm-row align-items-center gap-4 mb-4 pb-4 border-bottom">
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center text-primary fw-bold" 
                style={{ width: '100px', height: '100px', fontSize: '2.5rem', backgroundColor: 'var(--primary-light)', border: '2px solid var(--border-color)' }}
              >
                {getInitials(profileData.name)}
              </div>
              <div className="text-center text-sm-start">
                <h2 className="fw-bold mb-1">{profileData.name}</h2>
                <p className="text-muted mb-2 d-flex align-items-center gap-2 justify-content-center justify-content-sm-start">
                  <Mail size={16} /> {profileData.email}
                </p>
                <div className="pill-badge" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>
                  {profileData.role === 'ROLE_USER' ? 'Patient' : profileData.role}
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-sm-6">
                <div className="d-flex flex-column">
                  <span className="text-muted small fw-semibold mb-1 d-flex align-items-center gap-2">
                    <User size={16} /> Gender
                  </span>
                  <span className="fw-medium text-dark">{profileData.gender || 'Not specified'}</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex flex-column">
                  <span className="text-muted small fw-semibold mb-1 d-flex align-items-center gap-2">
                    <Calendar size={16} /> Date of Birth
                  </span>
                  <span className="fw-medium text-dark">{profileData.dateOfBirth || 'Not specified'}</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex flex-column">
                  <span className="text-muted small fw-semibold mb-1 d-flex align-items-center gap-2">
                    <Activity size={16} /> Age
                  </span>
                  <span className="fw-medium text-dark">{profileData.age ? `${profileData.age} years` : 'Not specified'}</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex flex-column">
                  <span className="text-muted small fw-semibold mb-1 d-flex align-items-center gap-2">
                    <Phone size={16} /> Phone Number
                  </span>
                  <span className="fw-medium text-dark">{profileData.phoneNumber || 'Not specified'}</span>
                </div>
              </div>
              <div className="col-sm-12">
                <div className="d-flex flex-column">
                  <span className="text-muted small fw-semibold mb-1 d-flex align-items-center gap-2">
                    <Clock size={16} /> Account Created
                  </span>
                  <span className="fw-medium text-dark">
                    {profileData.createdAt ? new Date(profileData.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Unknown'}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
