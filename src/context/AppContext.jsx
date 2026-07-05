import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDoctors } from '../data/mockDoctors';
import { mockPatientData } from '../data/mockPatients';
import { mockBlogs } from '../data/mockBlogs';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme Management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('healthhub_theme') || 'light';
  });

  // User Role Management (Simulated Roles: Patient, Doctor, Admin, Guest)
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('healthhub_userRole') || 'Patient';
  });

  // Mock Database State (persisted in localStorage)
  const [doctors, setDoctors] = useState(() => {
    const saved = localStorage.getItem('healthhub_doctors');
    return saved ? JSON.parse(saved) : mockDoctors;
  });

  const [patientData, setPatientData] = useState(() => {
    const saved = localStorage.getItem('healthhub_patientData');
    return saved ? JSON.parse(saved) : mockPatientData;
  });

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('healthhub_appointments');
    return saved ? JSON.parse(saved) : mockPatientData.appointments;
  });

  const [prescriptions, setPrescriptions] = useState(() => {
    const saved = localStorage.getItem('healthhub_prescriptions');
    return saved ? JSON.parse(saved) : mockPatientData.prescriptions;
  });

  const [blogs, setBlogs] = useState(() => {
    const saved = localStorage.getItem('healthhub_blogs');
    return saved ? JSON.parse(saved) : mockBlogs;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('healthhub_notifications');
    return saved ? JSON.parse(saved) : mockPatientData.notifications;
  });

  // Toasts management state (in-memory only)
  const [toasts, setToasts] = useState([]);

  // Apply Theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('healthhub_theme', theme);
  }, [theme]);

  // Persist other database modifications
  useEffect(() => {
    localStorage.setItem('healthhub_userRole', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('healthhub_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('healthhub_patientData', JSON.stringify(patientData));
  }, [patientData]);

  useEffect(() => {
    localStorage.setItem('healthhub_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('healthhub_prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem('healthhub_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('healthhub_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    triggerToast('Theme Switched', `Active theme: ${theme === 'light' ? 'Dark' : 'Light'} Mode`, 'info');
  };

  // Trigger Slide-In Toast Notification
  const triggerToast = (title, message, type = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  // Remove Toast
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Simulated Booking Flow
  const bookAppointment = (appointmentInfo) => {
    const newAppointment = {
      id: `apt-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Upcoming',
      ...appointmentInfo
    };
    
    setAppointments(prev => [newAppointment, ...prev]);
    
    // Add Notification
    addNotification(
      'Appointment Booked Successfully',
      `Your slot with ${appointmentInfo.doctorName} is registered for ${appointmentInfo.date} at ${appointmentInfo.time}.`,
      'success'
    );
    
    triggerToast('Booking Success', `Appointment set with ${appointmentInfo.doctorName}!`, 'success');
    return newAppointment;
  };

  // Cancel Appointment
  const cancelAppointment = (id) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status: 'Cancelled' } : apt)
    );
    
    const apt = appointments.find(a => a.id === id);
    addNotification(
      'Appointment Cancelled',
      `Your appointment with ${apt?.doctorName || 'Doctor'} has been cancelled.`,
      'warning'
    );
    
    triggerToast('Cancelled', 'Appointment cancelled successfully.', 'warning');
  };

  // Complete Appointment (Doctor Action)
  const completeAppointment = (id) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status: 'Completed' } : apt)
    );
    triggerToast('Completed', 'Appointment marked as completed.', 'success');
  };

  // Accept Appointment (Doctor Action)
  const acceptAppointment = (id) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status: 'Upcoming' } : apt)
    );
    triggerToast('Accepted', 'Appointment accepted.', 'success');
  };

  // Reject Appointment (Doctor Action)
  const rejectAppointment = (id) => {
    setAppointments(prev => 
      prev.map(apt => apt.id === id ? { ...apt, status: 'Rejected' } : apt)
    );
    triggerToast('Rejected', 'Appointment request declined.', 'error');
  };

  // Add digital prescription
  const addPrescription = (prescriptionInfo) => {
    const newRx = {
      id: `rx-${Math.floor(200 + Math.random() * 800)}`,
      date: new Date().toISOString().split('T')[0],
      ...prescriptionInfo
    };
    setPrescriptions(prev => [newRx, ...prev]);
    triggerToast('Rx Generated', 'Digital prescription uploaded successfully.', 'success');
  };

  // Add Notification
  const addNotification = (title, message) => {
    const newNtf = {
      id: `ntf-${Math.floor(500 + Math.random() * 500)}`,
      title,
      message,
      date: new Date().toISOString().split('T')[0],
      read: false
    };
    setNotifications(prev => [newNtf, ...prev]);
  };

  // Clear or Mark Notification Read
  const markNotificationRead = (id) => {
    setNotifications(prev => 
      prev.map(ntf => ntf.id === id ? { ...ntf, read: true } : ntf)
    );
  };

  // Manage Doctors (Admin Panel)
  const addDoctor = (newDoc) => {
    const doc = {
      id: `doc-${doctors.length + 1}`,
      rating: 5.0,
      reviewsCount: 0,
      reviews: [],
      ...newDoc
    };
    setDoctors(prev => [...prev, doc]);
    triggerToast('Success', `Dr. ${newDoc.name} profile added.`, 'success');
  };

  const updateDoctor = (updatedDoc) => {
    setDoctors(prev => prev.map(doc => doc.id === updatedDoc.id ? updatedDoc : doc));
    triggerToast('Success', `Dr. ${updatedDoc.name} profile updated.`, 'success');
  };

  const deleteDoctor = (id) => {
    setDoctors(prev => prev.filter(doc => doc.id !== id));
    triggerToast('Success', 'Doctor profile deleted.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        userRole,
        setUserRole,
        doctors,
        patientData,
        setPatientData,
        appointments,
        prescriptions,
        blogs,
        notifications,
        toasts,
        triggerToast,
        removeToast,
        bookAppointment,
        cancelAppointment,
        completeAppointment,
        acceptAppointment,
        rejectAppointment,
        addPrescription,
        markNotificationRead,
        addDoctor,
        updateDoctor,
        deleteDoctor
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
