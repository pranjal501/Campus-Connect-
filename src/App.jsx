import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { EventProvider } from './context/EventContext';

// Components
import Navbar from './components/Navbar';

// Public Pages
import LandingPage from './pages/LandingPage';
import EventsPage from './pages/EventsPage';

// Auth Pages (Updated Flow)
import CollegeSelection from './pages/auth/CollegeSelection';
import AddCollege from './pages/auth/AddCollege';
import RoleSelection from './pages/auth/RoleSelection';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';

// Dashboards
import ManagerDashboard from './pages/dashboards/ManagerDashboard';
import StudentDashboard from './pages/dashboards/StudentDashboard';
import FacultyDashboard from './pages/dashboards/FacultyDashboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (user.role === 'guest') return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            <Navbar />
            <Routes>
              {/* Public */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/events" element={<EventsPage />} />
              
              {/* Auth Flow: College -> Role -> Signup -> Login */}
              <Route path="/signup-college" element={<CollegeSelection />} />
              <Route path="/add-college" element={<AddCollege />} />
              <Route path="/signup-role/:collegeId" element={<RoleSelection />} />
              <Route path="/signup/:collegeId/:roleType" element={<Signup />} />
              
              <Route path="/login" element={<Login />} />
              
              {/* Protected Dashboards */}
              <Route path="/dashboard/manager" element={<ProtectedRoute allowedRoles={['club_manager']}><ManagerDashboard /></ProtectedRoute>} />
              <Route path="/dashboard/student" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
              <Route path="/dashboard/faculty" element={<ProtectedRoute allowedRoles={['faculty']}><FacultyDashboard /></ProtectedRoute>} />
            </Routes>
          </div>
        </BrowserRouter>
      </EventProvider>
    </AuthProvider>
  );
}

export default App;