import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { RoleSwitcher } from './components/layout/RoleSwitcher';
import { ToastContainer } from './components/ui/Toast';

// Public pages
import { Home } from './pages/Home';
import { DoctorListing } from './pages/Doctor/DoctorListing';
import { DoctorProfile } from './pages/Doctor/DoctorProfile';
import { AppointmentBooking } from './pages/Booking/AppointmentBooking';

// Auth pages
import { Login } from './pages/Auth/Login';
import { SignUp } from './pages/Auth/SignUp';
import { ForgotPassword } from './pages/Auth/ForgotPassword';
import { OTPVerification } from './pages/Auth/OTPVerification';

// Dashboards
import { PatientDashboard } from './pages/Dashboards/PatientDashboard';
import { DoctorDashboard } from './pages/Dashboards/DoctorDashboard';
import { AdminDashboard } from './pages/Dashboards/AdminDashboard';

// Additional modules
import { VideoConsultation } from './pages/Additional/VideoConsultation';
import { SymptomChecker } from './pages/Additional/SymptomChecker';
import { Blog } from './pages/Additional/Blog';
import { BlogDetails } from './pages/Additional/BlogDetails';
import { FAQ } from './pages/Additional/FAQ';
import { ContactUs } from './pages/Additional/ContactUs';
import { AboutUs } from './pages/Additional/AboutUs';
import { PrivacyPolicy, TermsConditions } from './pages/Additional/LegalPages';
import { Error404 } from './pages/Additional/Error404';
import { Maintenance } from './pages/Additional/Maintenance';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
          
          {/* Global Sticky Navigation header */}
          <Navbar />
          
          {/* Main Route Viewport */}
          <div className="flex-grow">
            <Routes>
              {/* Public portal pages */}
              <Route path="/" element={<Home />} />
              <Route path="/doctors" element={<DoctorListing />} />
              <Route path="/doctors/:id" element={<DoctorProfile />} />
              <Route path="/booking/:id" element={<AppointmentBooking />} />

              {/* Authentication workflows */}
              <Route path="/auth/login" element={<Login />} />
              <Route path="/auth/signup" element={<SignUp />} />
              <Route path="/auth/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth/otp" element={<OTPVerification />} />

              {/* Role-based Workspaces */}
              <Route path="/dashboard/patient" element={<PatientDashboard />} />
              <Route path="/dashboard/doctor" element={<DoctorDashboard />} />
              <Route path="/dashboard/admin" element={<AdminDashboard />} />

              {/* Additional modules */}
              <Route path="/video-consultation" element={<VideoConsultation />} />
              <Route path="/symptom-checker" element={<SymptomChecker />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetails />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-conditions" element={<TermsConditions />} />
              <Route path="/maintenance" element={<Maintenance />} />

              {/* Page fallbacks */}
              <Route path="*" element={<Error404 />} />
            </Routes>
          </div>

          {/* Footer content map */}
          <Footer />

          {/* Persistent debug helper role switcher */}
          <RoleSwitcher />

          {/* Floating slide-in notification toasts */}
          <ToastContainer />

        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
