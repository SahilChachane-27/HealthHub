import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { 
  Users, DollarSign, Calendar, Clipboard, FileText, Plus, Trash2, Check, X, CheckCircle, Clock 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock doctor earnings data
const doctorEarnings = [
  { month: 'Jan', earnings: 3500, count: 23 },
  { month: 'Feb', earnings: 4200, count: 28 },
  { month: 'Mar', earnings: 3900, count: 26 },
  { month: 'Apr', earnings: 4800, count: 32 },
  { month: 'May', earnings: 5200, count: 35 },
  { month: 'Jun', earnings: 5800, count: 39 }
];

export const DoctorDashboard = () => {
  const { 
    doctors, appointments, acceptAppointment, rejectAppointment, 
    completeAppointment, addPrescription, triggerToast 
  } = useApp();

  const [activeTab, setTab] = useState('overview');

  // New Prescription Form State
  const [rxForm, setRxForm] = useState({
    patientName: 'Alex Johnson',
    diagnosis: '',
    medications: [{ name: '', dosage: '', duration: '', instructions: '' }]
  });

  // Schedule editor state
  const doctor = doctors.find(doc => doc.id === 'doc-1') || doctors[0];
  const [schedule, setSchedule] = useState(doctor.slots);
  const [newSlotTime, setNewSlotTime] = useState('');
  const [selectedScheduleDay, setSelectedScheduleDay] = useState('Monday');

  // Filter appointments for this doctor (Dr. Marcus Sterling or doc-1)
  const doctorAppointments = appointments.filter(apt => apt.doctorId === doctor.id);
  const pendingRequests = doctorAppointments.filter(apt => apt.status === 'Upcoming' && !apt.isAccepted); // simulated check
  
  const totalEarningsVal = doctorAppointments
    .filter(apt => apt.status === 'Completed')
    .reduce((sum, apt) => sum + apt.fee, 0) + 12400; // base mock + new earnings

  // Handle adding prescription medication row
  const addMedicationRow = () => {
    setRxForm({
      ...rxForm,
      medications: [...rxForm.medications, { name: '', dosage: '', duration: '', instructions: '' }]
    });
  };

  // Remove medication row
  const removeMedicationRow = (idx) => {
    if (rxForm.medications.length === 1) return;
    setRxForm({
      ...rxForm,
      medications: rxForm.medications.filter((_, i) => i !== idx)
    });
  };

  // Handle medication field edits
  const handleMedChange = (idx, field, value) => {
    const meds = [...rxForm.medications];
    meds[idx][field] = value;
    setRxForm({ ...rxForm, medications: meds });
  };

  // Submit Prescription
  const handleRxSubmit = (e) => {
    e.preventDefault();
    if (!rxForm.diagnosis || rxForm.medications.some(m => !m.name || !m.dosage)) {
      triggerToast('Validation Error', 'Diagnosis and all medicine fields are required.', 'error');
      return;
    }

    addPrescription({
      doctorName: doctor.name,
      specialty: doctor.specialty,
      diagnosis: rxForm.diagnosis,
      medications: rxForm.medications
    });

    // Reset Form
    setRxForm({
      patientName: 'Alex Johnson',
      diagnosis: '',
      medications: [{ name: '', dosage: '', duration: '', instructions: '' }]
    });
    setTab('overview');
  };

  // Availability slot manager
  const handleAddSlot = () => {
    if (!newSlotTime) return;
    setSchedule(prev => {
      const updated = { ...prev };
      updated[selectedScheduleDay] = [...updated[selectedScheduleDay], newSlotTime].sort();
      return updated;
    });
    setNewSlotTime('');
    triggerToast('Slot Added', `New hours added for ${selectedScheduleDay}.`, 'success');
  };

  const handleRemoveSlot = (day, slotToDelete) => {
    setSchedule(prev => {
      const updated = { ...prev };
      updated[day] = updated[day].filter(s => s !== slotToDelete);
      return updated;
    });
    triggerToast('Slot Removed', `Slot removed from ${day}.`, 'info');
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[90vh]">
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setTab} />

      {/* Main Panel */}
      <main className="flex-grow p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/10 text-left space-y-8 overflow-x-hidden transition-colors duration-300">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* Header */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                Welcome back, {doctor.name}!
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Clinical Overview: Manage today's schedule and track clinic performance.
              </p>
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Today's Appointments */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-50 dark:bg-sky-950/20 text-sky-500 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Consultations</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">{doctorAppointments.length} Booked</span>
                </div>
              </div>

              {/* Pending Requests */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Upcoming Queue</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">
                    {doctorAppointments.filter(a => a.status === 'Upcoming').length} Pending
                  </span>
                </div>
              </div>

              {/* Earnings */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Earnings</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">${totalEarningsVal}</span>
                </div>
              </div>

              {/* Patients Count */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Patients Serviced</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">148 Active</span>
                </div>
              </div>

            </div>

            {/* Recharts Area Chart & Queue list */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Earnings Area Chart */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-50 dark:border-slate-800 pb-3">
                  Monthly Invoices Revenue Curve ($)
                </h3>
                <div className="h-64 w-full text-xs">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={doctorEarnings}>
                      <defs>
                        <linearGradient id="colorE" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="month" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip contentStyle={{ borderRadius: '12px' }} />
                      <Area type="monotone" dataKey="earnings" name="Earnings ($)" stroke="#0284c7" strokeWidth={3} fillOpacity={1} fill="url(#colorE)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Consultation Queue Widget */}
              <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-50 dark:border-slate-800 pb-3">
                  Consultation Queue
                </h3>
                <div className="space-y-4 max-h-[268px] overflow-y-auto pr-1">
                  {doctorAppointments.filter(a => a.status === 'Upcoming').length === 0 ? (
                    <div className="py-12 text-center text-xs text-slate-400">
                      No active bookings today.
                    </div>
                  ) : (
                    doctorAppointments.filter(a => a.status === 'Upcoming').map((apt) => (
                      <div key={apt.id} className="p-3.5 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-750 rounded-2xl space-y-2">
                        <div className="flex justify-between items-start">
                          <span className="font-semibold text-xs text-slate-800 dark:text-white block truncate">{apt.patientNotes || 'General check-up'}</span>
                          <span className="text-[9px] bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 px-1.5 py-0.5 rounded font-mono font-bold">{apt.id}</span>
                        </div>
                        <p className="text-[10px] text-slate-400">Patient: Alex Johnson &bull; {apt.type}</p>
                        
                        <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1">
                          <span className="font-semibold">{apt.date}</span>
                          <span>{apt.time}</span>
                        </div>

                        <div className="flex gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <button
                            onClick={() => completeAppointment(apt.id)}
                            className="flex-1 py-1.5 bg-teal-500 hover:bg-teal-600 text-[10px] font-bold text-white rounded-lg transition-colors cursor-pointer"
                          >
                            Mark Visited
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

        {/* APPOINTMENT LIST TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Appointment Management</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Appt ID</th>
                    <th className="pb-3">Patient</th>
                    <th className="pb-3">Date / Time</th>
                    <th className="pb-3">Meeting Type</th>
                    <th className="pb-3">Consult Fee</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Approve Queue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {doctorAppointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3.5 font-mono font-bold text-slate-850 dark:text-white">{apt.id}</td>
                      <td className="py-3.5 font-semibold text-slate-700 dark:text-slate-300">Alex Johnson</td>
                      <td className="py-3.5">
                        <span className="block font-semibold text-slate-750">{apt.date}</span>
                        <span className="text-[10px] text-slate-400">{apt.time}</span>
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
                      <td className="py-3.5 text-right flex gap-1 justify-end">
                        {apt.status === 'Upcoming' ? (
                          <>
                            <button
                              onClick={() => completeAppointment(apt.id)}
                              className="p-1 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/50 dark:text-emerald-400"
                              title="Mark Visited"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => rejectAppointment(apt.id)}
                              className="p-1 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:hover:bg-rose-950/50 dark:text-rose-400"
                              title="Reject Request"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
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

        {/* PATIENT DATABASE TAB */}
        {activeTab === 'patients' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Patient Database Logs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center text-sm">
                    AJ
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-slate-800 dark:text-white">Alex Johnson</h3>
                    <p className="text-[10px] text-slate-400">DOB: 1992-08-14 (Male)</p>
                  </div>
                </div>
                
                <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 border-t border-slate-50 dark:border-slate-800/40 pt-3">
                  <p>🩸 Blood Group: <strong>O+</strong></p>
                  <p>📞 Contact: <strong>+1 (555) 019-2834</strong></p>
                  <p>⚠️ Chronic History: <strong>Mild Hypertension</strong></p>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => setTab('prescription')}
                    className="flex-1 text-center py-2 bg-sky-500 hover:bg-sky-600 text-xs font-bold text-white rounded-xl transition-colors"
                  >
                    Issue Prescription (Rx)
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ISSUE PRESCRIPTION TAB */}
        {activeTab === 'prescription' && (
          <div className="space-y-6 max-w-3xl">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Write Digital Prescription (Rx)</h2>
            
            <form onSubmit={handleRxSubmit} className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
              
              {/* Select Patient */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Selected Patient</label>
                <select
                  value={rxForm.patientName}
                  onChange={(e) => setRxForm({ ...rxForm, patientName: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                >
                  <option value="Alex Johnson">Alex Johnson (Hypertension check)</option>
                </select>
              </div>

              {/* Diagnosis overview */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Diagnosis / Diagnostic Findings</label>
                <input
                  type="text"
                  value={rxForm.diagnosis}
                  onChange={(e) => setRxForm({ ...rxForm, diagnosis: e.target.value })}
                  placeholder="e.g. Mild Hypertension, seasonal allergic rhinitis"
                  className="w-full bg-slate-50 dark:bg-slate-800 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none"
                  required
                />
              </div>

              {/* Medications mapping */}
              <div className="space-y-3.5 border-t border-slate-150 dark:border-slate-800/80 pt-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Medications Registry</h4>
                  <button
                    type="button"
                    onClick={addMedicationRow}
                    className="flex items-center gap-1 text-[10px] font-bold text-sky-500 border border-sky-100 dark:border-sky-900/30 bg-sky-50/50 dark:bg-sky-950/20 px-2 py-1 rounded-lg"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add Medicine</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {rxForm.medications.map((med, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-750 rounded-2xl space-y-3 relative">
                      {rxForm.medications.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeMedicationRow(idx)}
                          className="absolute top-2 right-2 text-rose-500 p-1 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Medicine Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Lisinopril 10mg"
                            value={med.name}
                            onChange={(e) => handleMedChange(idx, 'name', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Dosage Frequency</label>
                          <input
                            type="text"
                            placeholder="e.g. 1 tablet daily"
                            value={med.dosage}
                            onChange={(e) => handleMedChange(idx, 'dosage', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Duration Course</label>
                          <input
                            type="text"
                            placeholder="e.g. 30 days"
                            value={med.duration}
                            onChange={(e) => handleMedChange(idx, 'duration', e.target.value)}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Special Instructions</label>
                        <input
                          type="text"
                          placeholder="e.g. Take in morning after breakfast"
                          value={med.instructions}
                          onChange={(e) => handleMedChange(idx, 'instructions', e.target.value)}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-lg px-2.5 py-1.5 text-xs"
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* Submit triggers */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-teal-100 dark:shadow-none cursor-pointer"
                >
                  Issue & Upload Prescription
                </button>
              </div>

            </form>
          </div>
        )}

        {/* EARNINGS SUMMARY TAB */}
        {activeTab === 'earnings' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Earnings Statement</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[500px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Month</th>
                    <th className="pb-3">Consultations Settled</th>
                    <th className="pb-3">Gross Earnings</th>
                    <th className="pb-3">Platform Deductible (5%)</th>
                    <th className="pb-3 text-right">Net Revenue</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {doctorEarnings.map((item) => {
                    const commission = item.earnings * 0.05;
                    const net = item.earnings - commission;
                    return (
                      <tr key={item.month}>
                        <td className="py-3 font-semibold text-slate-750 dark:text-slate-350">{item.month}</td>
                        <td className="py-3 font-medium text-slate-500">{item.count} appointments</td>
                        <td className="py-3 font-mono font-bold text-slate-800 dark:text-white">${item.earnings}</td>
                        <td className="py-3 font-mono text-slate-400">-${commission.toFixed(0)}</td>
                        <td className="py-3 font-mono font-bold text-teal-500 text-right">${net.toFixed(0)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HOURS AND SCHEDULE EDITING TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-3xl">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Availability Calendar Settings</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Selector day */}
              <div className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2">
                <h3 className="font-display font-extrabold text-xs text-slate-500 uppercase tracking-wider mb-3">Select Day</h3>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedScheduleDay(day)}
                    className={`w-full text-left px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors ${
                      selectedScheduleDay === day
                        ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20'
                        : 'text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* Right Slots edit grid */}
              <div className="md:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white">
                  Active slots for {selectedScheduleDay}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {schedule[selectedScheduleDay]?.length === 0 ? (
                    <p className="text-xs text-slate-400 py-3">No active time slots set for this day.</p>
                  ) : (
                    schedule[selectedScheduleDay]?.map((slot) => (
                      <span
                        key={slot}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center gap-1.5"
                      >
                        <span>{slot}</span>
                        <button
                          onClick={() => handleRemoveSlot(selectedScheduleDay, slot)}
                          className="text-rose-500 font-bold focus:outline-none"
                        >
                          ✕
                        </button>
                      </span>
                    ))
                  )}
                </div>

                {/* Add new time slot trigger */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex gap-2">
                  <input
                    type="text"
                    value={newSlotTime}
                    onChange={(e) => setNewSlotTime(e.target.value)}
                    placeholder="e.g. 05:00 PM"
                    className="flex-grow bg-slate-50 dark:bg-slate-800 text-slate-850 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none"
                  />
                  <button
                    onClick={handleAddSlot}
                    className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold"
                  >
                    Add Slot Hour
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

      </main>

    </div>
  );
};
