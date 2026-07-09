import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import UploadReport from './components/UploadReport';
import History from './components/History';
import Faq from './pages/Faq';
import ContactDirectory from './pages/ContactDirectory';
import Chatbot from './pages/Chatbot';
import EmergencyContact from './pages/EmergencyContact';
import ProfilePage from './pages/ProfilePage';
import EditProfile from './pages/EditProfile';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="d-flex flex-column min-vh-100 bg-light">
          <Navbar />
          <main className="flex-grow-1 container mt-4 mb-5">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/emergency-contact" element={<EmergencyContact />} />
              <Route path="/directory" element={<ProtectedRoute><ContactDirectory /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/upload" element={<ProtectedRoute><UploadReport /></ProtectedRoute>} />
              <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/profile/edit" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
            </Routes>
          </main>
          <footer className="bg-white py-3 text-center shadow-sm mt-auto">
            <p className="mb-0 text-muted">&copy; 2024 AI Medical Report Summarizer</p>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
