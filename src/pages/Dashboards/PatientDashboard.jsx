import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { Rating } from '../../components/ui/Rating';
import { 
  Heart, Activity, Thermometer, User, Scale, MapPin, Calendar, Clock, 
  Download, FileText, Printer, CheckCircle, CreditCard, ChevronRight, XCircle, Settings 
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock charts data
const vitalsHistory = [
  { month: 'Jan', bpSystolic: 122, bpDiastolic: 81, hr: 70 },
  { month: 'Feb', bpSystolic: 118, bpDiastolic: 79, hr: 73 },
  { month: 'Mar', bpSystolic: 124, bpDiastolic: 82, hr: 71 },
  { month: 'Apr', bpSystolic: 120, bpDiastolic: 80, hr: 72 },
  { month: 'May', bpSystolic: 121, bpDiastolic: 80, hr: 75 },
  { month: 'Jun', bpSystolic: 120, bpDiastolic: 80, hr: 72 }
];

export const PatientDashboard = () => {
  const { 
    patientData, setPatientData, appointments, cancelAppointment, 
    prescriptions, notifications, markNotificationRead, triggerToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  
  // Modals / Details states
  const [selectedRx, setSelectedRx] = useState(null);
  const [payingBill, setPayingBill] = useState(null);

  // Profile Form state
  const [profileForm, setProfileForm] = useState({
    name: patientData.profile.name,
    phone: patientData.profile.phone,
    address: patientData.profile.address,
    bloodGroup: patientData.profile.bloodGroup
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    setPatientData(prev => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...profileForm
      }
    }));
    triggerToast('Profile Updated', 'Your profile details have been saved.', 'success');
  };

  const handlePayBill = (billId) => {
    triggerToast('Bill Paid', 'Payment has been processed successfully.', 'success');
    setPayingBill(null);
  };

  const activeAppointments = appointments.filter(apt => apt.status === 'Upcoming');
  const pastAppointments = appointments.filter(apt => apt.status !== 'Upcoming');

  return (
    <div className="flex flex-col md:flex-row min-h-[90vh]">
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Dashboard Panel */}
      <main className="flex-grow p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/10 text-left space-y-8 overflow-x-hidden transition-colors duration-300">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* Header Greeting */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                Hello, {patientData.profile.name}!
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Here is a summary of your vitals logs and upcoming clinical schedules.
              </p>
            </div>

            {/* Vital Statistic Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* BP */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-500 flex items-center justify-center flex-shrink-0">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Blood Pressure</span>
                  <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white font-mono">{patientData.profile.vitals.bloodPressure}</span>
                </div>
              </div>

              {/* Heart Rate */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-500 flex items-center justify-center flex-shrink-0">
                  <Activity className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Heart Rate</span>
                  <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white font-mono">{patientData.profile.vitals.heartRate}</span>
                </div>
              </div>

              {/* Body Temp */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center flex-shrink-0">
                  <Thermometer className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Body Temp</span>
                  <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white font-mono">{patientData.profile.vitals.temperature}</span>
                </div>
              </div>

              {/* Weight / BMI */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-500 flex items-center justify-center flex-shrink-0">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">BMI Ratio</span>
                  <span className="text-sm sm:text-base font-extrabold text-slate-800 dark:text-white font-mono">{patientData.profile.vitals.bmi} (Healthy)</span>
                </div>
              </div>

            </div>

            {/* Vitals History Line Chart & Upcoming Appointments grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Chart Card */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-50 dark:border-slate-800 pb-3">
                  Cardiovascular History Logs (BP & Pulse)
                </h3>
                
                {/* Recharts Container */}
                <div className="h-64 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={vitalsHistory}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ borderRadius: '12px' }} />
                      <Line type="monotone" dataKey="bpSystolic" name="Systolic BP" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="bpDiastolic" name="Diastolic BP" stroke="#fb7185" strokeWidth={2} dot={{ r: 2 }} />
                      <Line type="monotone" dataKey="hr" name="Heart Rate (bpm)" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Upcoming Bookings Widget */}
              <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-50 dark:border-slate-800 pb-3">
                  Upcoming Consults ({activeAppointments.length})
                </h3>
                
                <div className="space-y-4 max-h-[268px] overflow-y-auto pr-1">
                  {activeAppointments.length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-400 space-y-2">
                      <p>No upcoming appointments found.</p>
                      <Link to="/doctors" className="inline-block text-sky-500 font-semibold hover:underline">Find Doctor</Link>
                    </div>
                  ) : (
                    activeAppointments.map((apt) => (
                      <div key={apt.id} className="p-3 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-750 rounded-2xl space-y-2.5">
                        <div className="flex gap-2">
                          <div className="h-10 w-10 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                            <img src={apt.doctorPhoto} alt={apt.doctorName} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0 text-xs">
                            <h4 className="font-bold text-slate-800 dark:text-white truncate">{apt.doctorName}</h4>
                            <p className="text-[10px] text-slate-400">{apt.specialty}</p>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {apt.date}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {apt.time}</span>
                        </div>

                        <div className="flex gap-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
                          <button
                            onClick={() => cancelAppointment(apt.id)}
                            className="flex-1 text-center py-1.5 bg-rose-50 hover:bg-rose-100 text-[10px] font-bold text-rose-600 rounded-lg transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* APPOINTMENTS HISTORY TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Appointments Registry</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Doctor</th>
                    <th className="pb-3">Specialty</th>
                    <th className="pb-3">Date / Time</th>
                    <th className="pb-3">Consult Type</th>
                    <th className="pb-3">Fee Paid</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3.5 flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg overflow-hidden bg-slate-100">
                          <img src={apt.doctorPhoto} alt={apt.doctorName} className="w-full h-full object-cover" />
                        </div>
                        <span className="font-semibold text-slate-850 dark:text-white">{apt.doctorName}</span>
                      </td>
                      <td className="py-3.5 text-slate-500">{apt.specialty}</td>
                      <td className="py-3.5 text-slate-500">
                        <span className="block font-semibold text-slate-700 dark:text-slate-300">{apt.date}</span>
                        <span className="text-[10px]">{apt.time}</span>
                      </td>
                      <td className="py-3.5 text-slate-400">{apt.type}</td>
                      <td className="py-3.5 font-mono font-semibold">${apt.fee}</td>
                      <td className="py-3.5 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                          apt.status === 'Upcoming' 
                            ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400' 
                            : apt.status === 'Completed'
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
                              : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                        }`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        {apt.status === 'Upcoming' ? (
                          <button
                            onClick={() => cancelAppointment(apt.id)}
                            className="text-rose-600 hover:text-rose-700 font-semibold focus:outline-none"
                          >
                            Cancel
                          </button>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MEDICAL RECORDS TAB */}
        {activeTab === 'records' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Lab & Diagnostic Reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {patientData.medicalRecords.map((rec) => (
                <div key={rec.id} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      {rec.type}
                    </span>
                    <h3 className="font-display font-bold text-sm text-slate-850 dark:text-white line-clamp-1">{rec.name}</h3>
                    <p className="text-[10px] text-slate-400">Issued by: {rec.doctor}</p>
                    <span className="text-[10px] text-slate-400 block">{rec.date}</span>
                  </div>
                  <button
                    onClick={() => {
                      triggerToast('Download Started', `Downloading: ${rec.name}`, 'info');
                    }}
                    className="w-full flex items-center justify-center gap-1.5 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRESCRIPTIONS TAB */}
        {activeTab === 'prescriptions' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Prescription Cloud</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-sky-500 tracking-wider">{rx.specialty}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{rx.id}</span>
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-850 dark:text-white">Rx from {rx.doctorName}</h3>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Diagnosis: <span className="font-normal text-slate-500">{rx.diagnosis}</span></p>
                    <span className="text-[10px] text-slate-400 block">{rx.date}</span>
                  </div>
                  <button
                    onClick={() => setSelectedRx(rx)}
                    className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold rounded-xl transition-colors shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
                  >
                    Open Digital Rx
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BILLS TAB */}
        {activeTab === 'billing' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Invoices & Statements</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[500px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Invoice ID</th>
                    <th className="pb-3">Description</th>
                    <th className="pb-3">Billing Date</th>
                    <th className="pb-3">Method</th>
                    <th className="pb-3">Total Amount</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {patientData.billing.map((bill) => (
                    <tr key={bill.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3.5 font-mono font-bold text-slate-800 dark:text-white">{bill.id}</td>
                      <td className="py-3.5 text-slate-500">{bill.description}</td>
                      <td className="py-3.5 text-slate-400">{bill.date}</td>
                      <td className="py-3.5 text-slate-400">{bill.method}</td>
                      <td className="py-3.5 font-mono font-semibold text-slate-800 dark:text-white">${bill.amount}</td>
                      <td className="py-3.5 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                          bill.status === 'Paid' 
                            ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' 
                            : 'bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
                        }`}>
                          {bill.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        {bill.status === 'Unpaid' ? (
                          <button
                            onClick={() => setPayingBill(bill)}
                            className="text-sky-500 hover:text-sky-600 font-bold focus:outline-none cursor-pointer"
                          >
                            Pay Bill
                          </button>
                        ) : (
                          <button
                            onClick={() => triggerToast('Download', 'Downloading receipt...', 'info')}
                            className="text-slate-400 hover:text-slate-600"
                          >
                            Receipt
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Personal Profile Settings</h2>
            <form onSubmit={handleProfileSave} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Phone Number</label>
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Blood Group</label>
                  <input
                    type="text"
                    value={profileForm.bloodGroup}
                    onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Home Address</label>
                  <input
                    type="text"
                    value={profileForm.address}
                    onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        )}

      </main>

      {/* PRESCRIPTION MODAL */}
      {selectedRx && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-left shadow-2xl relative animate-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <div>
                <span className="text-[10px] bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 font-bold px-2 py-0.5 rounded font-mono">
                  {selectedRx.id}
                </span>
                <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white mt-1.5">
                  Clinical Digital Prescription
                </h3>
              </div>
              <button
                onClick={() => setSelectedRx(null)}
                className="text-slate-400 hover:text-slate-650"
              >
                ✕
              </button>
            </div>

            {/* Diagnosis */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 text-xs">
                <div>
                  <span className="text-slate-400 block">Prescribing Physician:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedRx.doctorName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Issue Date:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{selectedRx.date}</span>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/40 text-xs space-y-1">
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[9px] block">Diagnosis Overview</span>
                <p className="text-slate-700 dark:text-slate-300 font-semibold">{selectedRx.diagnosis}</p>
              </div>

              {/* Medications */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Medications Log</h4>
                <div className="space-y-2">
                  {selectedRx.medications.map((med, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-750 rounded-xl text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-slate-800 dark:text-white block">{med.name}</span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{med.instructions}</span>
                      </div>
                      <div className="text-right">
                        <span className="bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-400 text-[10px] font-bold px-2 py-0.5 rounded block w-max ml-auto">{med.dosage}</span>
                        <span className="text-[10px] text-slate-400 block mt-1">{med.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex gap-2 justify-end">
              <button
                onClick={() => {
                  triggerToast('Printing', 'Triggering system print mockup...', 'info');
                }}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl text-slate-750 dark:text-slate-350 flex items-center gap-1.5"
              >
                <Printer className="h-4 w-4" />
                <span>Print Rx</span>
              </button>
              <button
                onClick={() => setSelectedRx(null)}
                className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold rounded-xl"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

      {/* BILLING PAYMENT CHECKOUT MODAL */}
      {payingBill && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-left shadow-2xl relative animate-in zoom-in-95 duration-150">
            <div className="space-y-4">
              <div className="text-center">
                <CreditCard className="h-10 w-10 text-sky-500 mx-auto mb-2" />
                <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Pay Invoice</h3>
                <p className="text-xs text-slate-400">Secure simulated check-out transaction</p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-850 p-4 border border-slate-100 dark:border-slate-750 rounded-2xl text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-400">Invoice ID:</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-white">{payingBill.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Details:</span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">{payingBill.description}</span>
                </div>
                <div className="border-t border-slate-200/50 dark:border-slate-700/50 w-full my-2"></div>
                <div className="flex justify-between items-center text-sm font-bold text-slate-850 dark:text-white">
                  <span>Amount Due:</span>
                  <span className="font-mono text-lg text-sky-500">${payingBill.amount}</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setPayingBill(null)}
                  className="flex-1 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handlePayBill(payingBill.id)}
                  className="flex-1 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold"
                >
                  Authorize Payment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
