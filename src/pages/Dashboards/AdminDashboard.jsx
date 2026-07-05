import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sidebar } from '../../components/layout/Sidebar';
import { Rating } from '../../components/ui/Rating';
import { 
  Users, DollarSign, Activity, Calendar, Plus, Trash2, Edit2, ShieldAlert, CheckCircle, BarChart3, Settings 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const analyticsData = [
  { name: 'Cardiology', Appointments: 14, Revenue: 2100 },
  { name: 'Pediatrics', Appointments: 9, Revenue: 990 },
  { name: 'Dermatology', Appointments: 12, Revenue: 1500 },
  { name: 'Orthopedics', Appointments: 18, Revenue: 2880 },
  { name: 'General Medicine', Appointments: 25, Revenue: 2000 }
];

export const AdminDashboard = () => {
  const { 
    doctors, addDoctor, updateDoctor, deleteDoctor, 
    appointments, cancelAppointment, triggerToast 
  } = useApp();

  const [activeTab, setTab] = useState('overview');

  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);

  // Add Doctor Form State
  const [addForm, setAddForm] = useState({
    name: '',
    specialty: 'Cardiology',
    qualification: '',
    experience: 5,
    fee: 100,
    hospital: '',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    bio: '',
    education: '',
    experienceDetails: '',
    languages: 'English',
    awards: ''
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!addForm.name || !addForm.qualification || !addForm.hospital) {
      triggerToast('Validation Error', 'Please fill in name, qualifications, and hospital.', 'error');
      return;
    }

    addDoctor({
      ...addForm,
      experience: parseInt(addForm.experience),
      fee: parseInt(addForm.fee),
      education: addForm.education.split('\n').filter(l => l.trim()),
      experienceDetails: addForm.experienceDetails.split('\n').filter(l => l.trim()),
      languages: addForm.languages.split(',').map(s => s.trim()),
      awards: addForm.awards.split('\n').filter(l => l.trim()),
      slots: {
        'Monday': ['09:00 AM', '11:00 AM', '02:00 PM'],
        'Wednesday': ['10:00 AM', '01:00 PM', '04:00 PM'],
        'Friday': ['09:00 AM', '12:00 PM', '03:00 PM']
      }
    });

    // Reset Form
    setAddForm({
      name: '',
      specialty: 'Cardiology',
      qualification: '',
      experience: 5,
      fee: 100,
      hospital: '',
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
      bio: '',
      education: '',
      experienceDetails: '',
      languages: 'English',
      awards: ''
    });
    setShowAddModal(false);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateDoctor(editingDoctor);
    setEditingDoctor(null);
  };

  const totalRevenue = appointments
    .filter(apt => apt.status === 'Completed')
    .reduce((sum, apt) => sum + apt.fee, 0) + 9470; // Mock base revenue + new payments

  return (
    <div className="flex flex-col md:flex-row min-h-[90vh]">
      
      {/* Sidebar Nav */}
      <Sidebar activeTab={activeTab} setActiveTab={setTab} />

      {/* Main Admin Content */}
      <main className="flex-grow p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/10 text-left space-y-8 overflow-x-hidden transition-colors duration-300">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* Header */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
                Analytics Control Center
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Admin view: Live stats summaries, revenue charts, and platform configurations.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Total Docs */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-sky-50 dark:bg-sky-950/20 text-sky-500 flex items-center justify-center flex-shrink-0">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Doctors</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">{doctors.length} Verified</span>
                </div>
              </div>

              {/* Total Patients */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-500 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Patients</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">1,482 Enrolled</span>
                </div>
              </div>

              {/* Total Bookings */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-500 flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Appointments</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">{appointments.length} Booked</span>
                </div>
              </div>

              {/* Platform Revenue */}
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Total Gross Revenue</span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-800 dark:text-white font-mono">${totalRevenue}</span>
                </div>
              </div>

            </div>

            {/* Recharts Bar Chart */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
              <h3 className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-50 dark:border-slate-800 pb-3">
                Departmental Bookings & Revenue Distribution
              </h3>
              <div className="h-72 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis yAxisId="left" stroke="#3b82f6" />
                    <YAxis yAxisId="right" orientation="right" stroke="#10b981" />
                    <Tooltip contentStyle={{ borderRadius: '12px' }} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="Appointments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="Revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>
        )}

        {/* MANAGE DOCTORS TAB */}
        {activeTab === 'doctors' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Manage Specialist Directory</h2>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Doctor</span>
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[700px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Photo</th>
                    <th className="pb-3">Doctor Name</th>
                    <th className="pb-3">Specialty</th>
                    <th className="pb-3">Qualifications</th>
                    <th className="pb-3">Consult Fee</th>
                    <th className="pb-3">Rating</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {doctors.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3">
                        <div className="h-10 w-10 rounded-lg overflow-hidden bg-slate-100">
                          <img src={doc.photo} alt={doc.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="py-3 font-semibold text-slate-800 dark:text-white">{doc.name}</td>
                      <td className="py-3 text-slate-500">{doc.specialty}</td>
                      <td className="py-3 text-slate-400 font-medium">{doc.qualification}</td>
                      <td className="py-3 font-mono font-bold">${doc.fee}</td>
                      <td className="py-3">
                        <Rating rating={doc.rating} size={11} />
                      </td>
                      <td className="py-3 text-right space-x-2">
                        <button
                          onClick={() => setEditingDoctor(doc)}
                          className="p-1.5 rounded bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-600 dark:text-slate-300 inline-block focus:outline-none"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteDoctor(doc.id)}
                          className="p-1.5 rounded bg-rose-50 dark:bg-rose-950/20 hover:bg-rose-100 text-rose-600 dark:text-rose-400 inline-block focus:outline-none"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MANAGE PATIENTS TAB */}
        {activeTab === 'patients' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">Enrolled Patient Database</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[500px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Name</th>
                    <th className="pb-3">Contact Info</th>
                    <th className="pb-3">Blood Group</th>
                    <th className="pb-3">Mailing Address</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="py-3.5 font-semibold text-slate-850 dark:text-white">Alex Johnson</td>
                    <td className="py-3.5 text-slate-500">
                      <span className="block">alex.johnson@example.com</span>
                      <span className="text-[10px] font-semibold">+1 (555) 019-2834</span>
                    </td>
                    <td className="py-3.5 font-bold text-sky-500">O+</td>
                    <td className="py-3.5 text-slate-450">Seattle, WA</td>
                    <td className="py-3.5 text-center">
                      <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        Active
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        onClick={() => triggerToast('Patient Banned', 'Simulated patient suspension', 'warning')}
                        className="text-rose-500 hover:text-rose-600 font-semibold"
                      >
                        Suspend
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MANAGE BOOKINGS TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white font-display">System Appointment Registry</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm overflow-x-auto">
              <table className="w-full text-xs text-left min-w-[650px]">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px] font-bold">
                    <th className="pb-3">Appt ID</th>
                    <th className="pb-3">Doctor</th>
                    <th className="pb-3">Patient</th>
                    <th className="pb-3">Date / Time</th>
                    <th className="pb-3">Consult Fee</th>
                    <th className="pb-3 text-center">Status</th>
                    <th className="pb-3 text-right">Administrative Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 dark:divide-slate-800/40">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                      <td className="py-3.5 font-mono font-bold text-slate-800 dark:text-white">{apt.id}</td>
                      <td className="py-3.5 text-slate-700 dark:text-slate-350">{apt.doctorName}</td>
                      <td className="py-3.5 text-slate-700 dark:text-slate-350">Alex Johnson</td>
                      <td className="py-3.5">
                        <span className="block font-semibold">{apt.date}</span>
                        <span className="text-[10px] text-slate-450">{apt.time}</span>
                      </td>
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
                            className="text-rose-500 hover:text-rose-600 font-semibold"
                          >
                            Cancel Appointment
                          </button>
                        ) : (
                          <span className="text-slate-450">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* ADD DOCTOR MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full text-left shadow-2xl relative overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-5">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Add New Doctor Profile</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Doctor Name</label>
                  <input type="text" placeholder="Dr. Jane Watson" value={addForm.name} onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2" required />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Specialty</label>
                  <select value={addForm.specialty} onChange={(e) => setAddForm({ ...addForm, specialty: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2">
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Gynaecology">Gynaecology</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Qualification Degree</label>
                  <input type="text" placeholder="MD, PhD (Stanford)" value={addForm.qualification} onChange={(e) => setAddForm({ ...addForm, qualification: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2" required />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Exp Years</label>
                  <input type="number" value={addForm.experience} onChange={(e) => setAddForm({ ...addForm, experience: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fee ($)</label>
                  <input type="number" value={addForm.fee} onChange={(e) => setAddForm({ ...addForm, fee: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hospital / Clinic Location</label>
                <input type="text" placeholder="Sterling Heart & Vascular Institute" value={addForm.hospital} onChange={(e) => setAddForm({ ...addForm, hospital: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2" required />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Biography / Summary</label>
                <textarea rows="3" placeholder="Overview about doctor's clinical history..." value={addForm.bio} onChange={(e) => setAddForm({ ...addForm, bio: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2"></textarea>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Education details (one per line)</label>
                <textarea rows="2" placeholder="Fellowship in Cardiology - Mayo Clinic" value={addForm.education} onChange={(e) => setAddForm({ ...addForm, education: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2"></textarea>
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 justify-end">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold">Register Doctor</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT DOCTOR MODAL */}
      {editingDoctor && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full text-left shadow-2xl relative animate-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-5">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Edit Doctor: {editingDoctor.name}</h3>
              <button onClick={() => setEditingDoctor(null)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Consultation Fee ($)</label>
                <input
                  type="number"
                  value={editingDoctor.fee}
                  onChange={(e) => setEditingDoctor({ ...editingDoctor, fee: parseInt(e.target.value) })}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Hospital / Clinic Address</label>
                <input
                  type="text"
                  value={editingDoctor.hospital}
                  onChange={(e) => setEditingDoctor({ ...editingDoctor, hospital: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="flex gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 justify-end">
                <button type="button" onClick={() => setEditingDoctor(null)} className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-xl font-bold">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
