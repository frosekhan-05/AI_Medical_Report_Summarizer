import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Mail, Lock, ArrowRight, User, Users, Calendar, Hash, Phone, Eye, EyeOff } from 'lucide-react';
import { FaHospital } from 'react-icons/fa';
import AuthService from '../services/AuthService';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [dob, setDob] = useState('');
  const [age, setAge] = useState('');
  const [phoneCode, setPhoneCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Auto-calculate age when DOB changes
  useEffect(() => {
    if (dob) {
      const today = new Date();
      const birthDate = new Date(dob);
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      setAge(calculatedAge >= 0 ? calculatedAge : 0);
    } else {
      setAge('');
    }
  }, [dob]);

  const validatePassword = (pwd) => {
    const minLength = pwd.length >= 8;
    const hasUpper = /[A-Z]/.test(pwd);
    const hasLower = /[a-z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
    
    if (!minLength) return "Password must be at least 8 characters.";
    if (!hasUpper) return "Password must contain one uppercase letter.";
    if (!hasLower) return "Password must contain one lowercase letter.";
    if (!hasNumber) return "Password must contain one number.";
    if (!hasSpecial) return "Password must contain one special character.";
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Name is required.');
    if (!gender) return setError('Gender is required.');
    if (!dob) return setError('Date of Birth is required.');
    if (!phoneNumber.trim()) return setError('Phone Number is required.');
    if (!/^\d+$/.test(phoneNumber.trim())) return setError('Phone Number must contain only digits.');
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return setError('Invalid email format.');
    
    const pwdError = validatePassword(password);
    if (pwdError) return setError(pwdError);
    
    if (password !== confirmPassword) return setError('Passwords do not match.');

    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const fullPhoneNumber = `${phoneCode}${phoneNumber.trim()}`;
      await AuthService.register(name, email, password, gender, dob, age, fullPhoneNumber);
      setSuccess('Registration Successful');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get today's date formatted as YYYY-MM-DD for the max attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="auth-page">
      <div className="auth-orb auth-orb-1" />
      <div className="auth-orb auth-orb-2" />
      
      <div className="auth-card" style={{ maxWidth: '500px' }}>
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <FaHospital size={20} color="#fff" />
          </div>
          <span className="auth-logo-text gradient-text">MedSummarizer AI</span>
        </div>

        <h1 className="auth-title">Create an Account</h1>
        <p className="auth-subtitle">Join us to manage and summarize medical reports instantly.</p>

        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2 mb-4" role="alert" style={{ borderRadius: '12px' }}>
            <AlertCircle size={18} /> {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2 mb-4" role="alert" style={{ borderRadius: '12px' }}>
            <CheckCircle size={18} /> {success}
          </div>
        )}

        <form onSubmit={handleRegister} className="auth-form">
          <div className="form-group">
            <label className="form-label">Patient Name</label>
            <div className="input-icon-wrapper">
              <User className="input-icon" size={18} />
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={e => setName(e.target.value)}
                className="form-input with-icon"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Gender</label>
            <div className="input-icon-wrapper">
              <Users className="input-icon" size={18} />
              <select
                value={gender}
                onChange={e => setGender(e.target.value)}
                className="form-input with-icon text-muted"
                style={{ appearance: 'none' }}
              >
                <option value="" disabled>Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="col-md-7">
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <div className="input-icon-wrapper">
                  <Calendar className="input-icon" size={18} />
                  <input
                    type="date"
                    max={today}
                    value={dob}
                    onChange={e => setDob(e.target.value)}
                    className="form-input with-icon text-muted"
                    placeholder="Select date of birth"
                  />
                </div>
              </div>
            </div>
            <div className="col-md-5">
              <div className="form-group">
                <label className="form-label">Age</label>
                <div className="input-icon-wrapper">
                  <Hash className="input-icon" size={18} />
                  <input
                    type="text"
                    readOnly
                    value={age}
                    placeholder="Auto-calculated"
                    className="form-input with-icon bg-light text-muted"
                    style={{ pointerEvents: 'none' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="d-flex gap-2">
              <div style={{ width: '90px' }}>
                <select
                  value={phoneCode}
                  onChange={e => setPhoneCode(e.target.value)}
                  className="form-input text-center text-muted px-2"
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                  <option value="+61">+61</option>
                </select>
              </div>
              <div className="input-icon-wrapper flex-grow-1">
                <Phone className="input-icon" size={18} />
                <input
                  type="text"
                  placeholder="98765 43210"
                  value={phoneNumber}
                  onChange={e => setPhoneNumber(e.target.value)}
                  className="form-input with-icon"
                />
              </div>
            </div>
          </div>

          <div className="form-group mt-2">
            <label className="form-label">Email Address</label>
            <div className="input-icon-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                placeholder="patient@gmail.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="form-input with-icon"
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label mb-1">Password</label>
                <div className="input-icon-wrapper">
                  <Lock className="input-icon" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="form-input with-icon"
                    style={{ paddingRight: '40px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '14px',
                      background: 'none',
                      border: 'none',
                      color: '#9ca3af',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="form-group">
                <label className="form-label mb-1">Confirm Password</label>
                <div className="input-icon-wrapper">
                  <Lock className="input-icon" size={18} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    className="form-input with-icon"
                    style={{ paddingRight: '40px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '14px',
                      background: 'none',
                      border: 'none',
                      color: '#9ca3af',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="auth-btn mt-4" disabled={loading}>
            {loading ? 'Signing up...' : 'Register'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="auth-divider">
          <span>already registered?</span>
        </div>

        <p style={{ textAlign: 'center', fontSize: 14, color: '#6b7280', margin: 0 }}>
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
