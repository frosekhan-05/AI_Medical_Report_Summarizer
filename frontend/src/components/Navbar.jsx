import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, FileText, Upload, Clock, Sparkles, AlertTriangle, User, Settings, Key } from 'lucide-react';
import { FaHospital } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout, userName } = useContext(AuthContext);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active-link' : 'text-muted';
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom py-3 sticky-top">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2 me-5" to="/">
          <div className="bg-primary text-white p-2 rounded-3 shadow-sm d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
            <FaHospital size={24} />
          </div>
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold fs-5 text-dark">AI Medical Report</span>
            <span className="text-muted small fw-medium" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>SUMMARIZER</span>
          </div>
        </Link>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Centered Links */}
          <ul className="navbar-nav mx-auto gap-2 gap-lg-4 fw-medium">
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/dashboard')}`} to="/dashboard">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/upload')}`} to="/upload">Upload Report</Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/history')}`} to="/history">History</Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/faq')}`} to="/faq">FAQs</Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className={`nav-link px-3 rounded-pill fw-bold text-danger ${isActive('/emergency-contact') === 'active-link' ? 'bg-danger bg-opacity-10' : ''}`} to="/emergency-contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <AlertTriangle size={16} />
                    Emergency Contact
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/')}`} to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <a className="nav-link px-2 text-muted" href="#">Features</a>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link px-2 ${isActive('/faq')}`} to="/faq">FAQs</Link>
                </li>
                <li className="nav-item">
                  <a className="nav-link px-2 text-muted" href="#">Contact</a>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className={`nav-link px-3 rounded-pill fw-bold text-danger ${isActive('/emergency-contact') === 'active-link' ? 'bg-danger bg-opacity-10' : ''}`} to="/emergency-contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <AlertTriangle size={16} />
                    Emergency Contact
                  </Link>
                </li>
              </>
            )}
          </ul>
          
          {/* Right Action */}
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            {isAuthenticated ? (
              <div className="d-flex align-items-center gap-3">
                {/* Profile Dropdown */}
                <div className="position-relative" ref={dropdownRef}>
                  <button 
                    className="btn rounded-circle d-flex align-items-center justify-content-center p-0" 
                    style={{ width: '40px', height: '40px', backgroundColor: 'var(--bg-color)', color: 'var(--primary-color)', fontWeight: '600', border: '1px solid var(--border-color)', transition: 'all 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    {getInitials(userName || 'User Name')}
                  </button>

                  {/* Dropdown Menu (Floating) */}
                  {isDropdownOpen && (
                    <div 
                      className="clinical-card position-absolute end-0 mt-2 shadow-lg" 
                      style={{ 
                        width: '240px', 
                        zIndex: 9999, /* High z-index to sit on top of everything */
                        top: '100%', 
                        padding: '0',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid var(--border-color)',
                        borderRadius: '12px',
                        overflow: 'hidden'
                      }}
                    >
                      <div className="p-3 border-bottom" style={{ backgroundColor: '#F9FAFB' }}>
                        <div className="fw-bold text-dark text-truncate">{userName || 'User Name'}</div>
                        <div className="text-muted small text-truncate">user@example.com</div>
                      </div>
                      <div className="py-2 bg-white">
                        <Link to="/profile" className="dropdown-item d-flex align-items-center gap-2 px-3 py-2 text-dark" onClick={() => setIsDropdownOpen(false)}>
                          <User size={16} className="text-muted" /> View Profile
                        </Link>
                        <Link to="/profile/edit" className="dropdown-item d-flex align-items-center gap-2 px-3 py-2 text-dark" onClick={() => setIsDropdownOpen(false)}>
                          <Settings size={16} className="text-muted" /> Edit Profile
                        </Link>
                        <Link to="/profile?password=true" className="dropdown-item d-flex align-items-center gap-2 px-3 py-2 text-dark" onClick={() => setIsDropdownOpen(false)}>
                          <Key size={16} className="text-muted" /> Change Password
                        </Link>
                      </div>
                      <div className="border-top py-2 bg-white">
                        <button className="dropdown-item d-flex align-items-center gap-2 px-3 py-2 text-danger fw-medium" onClick={() => { setIsDropdownOpen(false); logout(); }}>
                          <LogOut size={16} /> Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button className="clinical-btn-primary px-3 py-2" onClick={() => navigate('/upload')}>
                  <Sparkles size={16} className="me-2" /> Summarize Report
                </button>
              </div>
            ) : (
              <>
                <Link className="btn text-dark fw-semibold" to="/login">Login</Link>
                <Link className="clinical-btn-primary px-3 py-2" style={{ textDecoration: 'none' }} to="/register">
                  <Sparkles size={16} className="me-2" /> Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
