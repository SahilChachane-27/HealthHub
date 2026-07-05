import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Calendar as CalendarIcon, Clock, User, CreditCard, CheckCircle, ArrowLeft, ArrowRight, Ticket, Upload, FileText, ChevronRight 
} from 'lucide-react';

export const AppointmentBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { doctors, bookAppointment, triggerToast } = useApp();
  
  // Find doctor
  const doctor = doctors.find((doc) => doc.id === id);

  // Flow State
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [patientInfo, setPatientInfo] = useState({ name: 'Alex Johnson', age: 34, phone: '+1 (555) 019-2834', notes: '' });
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [bookingResult, setBookingResult] = useState(null);

  if (!doctor) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-xl font-bold">Doctor Not Found</h2>
        <Link to="/doctors" className="mt-4 inline-block bg-sky-500 text-white px-4 py-2 rounded-xl text-xs">
          Back to Listings
        </Link>
      </div>
    );
  }

  // Get next 7 days for booking calendar (simulated)
  const getNextDays = () => {
    const days = [];
    const dateNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      const dayName = dateNames[d.getDay()];
      
      // Only include days the doctor has slots for
      if (doctor.slots[dayName]) {
        days.push({
          rawDate: d.toISOString().split('T')[0],
          dayName: dayName,
          dayNum: d.getDate(),
          month: monthNames[d.getMonth()],
          slots: doctor.slots[dayName]
        });
      }
    }
    return days;
  };

  const bookingDays = getNextDays();
  const selectedDayInfo = bookingDays.find(d => d.rawDate === selectedDate);

  // File Upload Simulation
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadedFile(file.name);
    setUploadProgress(10);
    
    // Simulate loading progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          triggerToast('Uploaded', 'Medical record uploaded successfully.', 'success');
          return 100;
        }
        return prev + 30;
      });
    }, 200);
  };

  // Coupon Application
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'HEALTH50') {
      setDiscount(0.5);
      triggerToast('Promo Code Applied', '50% discount applied to your consultation.', 'success');
    } else {
      triggerToast('Invalid Coupon', 'The promo code entered is invalid or expired.', 'error');
    }
  };

  // Calculate pricing
  const subtotal = doctor.fee;
  const serviceFee = 5;
  const discountAmount = subtotal * discount;
  const total = subtotal + serviceFee - discountAmount;

  // Complete booking
  const handleCompleteBooking = () => {
    const res = bookAppointment({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      doctorPhoto: doctor.photo,
      date: selectedDate,
      time: selectedSlot,
      type: paymentMethod === 'insurance' ? 'In-Person (Insurance)' : 'Video Consultation',
      patientNotes: patientInfo.notes,
      fee: total
    });
    setBookingResult(res);
    setStep(4);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back to doctor */}
      <div className="text-left">
        <Link
          to={`/doctors/${doctor.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-sky-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Profile</span>
        </Link>
      </div>

      {/* Progress Stepper Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center justify-between max-w-xl mx-auto">
          {[
            { num: 1, label: 'Slots' },
            { num: 2, label: 'Info' },
            { num: 3, label: 'Checkout' },
            { num: 4, label: 'Success' }
          ].map((s) => (
            <div key={s.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  step === s.num 
                    ? 'bg-sky-500 text-white ring-4 ring-sky-100 dark:ring-sky-950' 
                    : step > s.num 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                }`}>
                  {s.num}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  step === s.num ? 'text-sky-500' : 'text-slate-400'
                }`}>
                  {s.label}
                </span>
              </div>
              {s.num < 4 && (
                <div className={`h-0.5 flex-grow mx-4 rounded-full ${
                  step > s.num ? 'bg-teal-500' : 'bg-slate-100 dark:bg-slate-800'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Body Columns: Step form + right summary card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Step Forms */}
        <div className="md:col-span-8 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm text-left">
          
          {/* STEP 1: SELECT SLOTS */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">
                  Choose Appointment Date & Time
                </h3>
                <p className="text-xs text-slate-400">
                  Select an available calendar date below to see open time slots.
                </p>
              </div>

              {/* Day Picker Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Available Days</h4>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {bookingDays.map((day) => (
                    <button
                      key={day.rawDate}
                      onClick={() => {
                        setSelectedDate(day.rawDate);
                        setSelectedSlot('');
                      }}
                      className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col justify-center items-center gap-1 ${
                        selectedDate === day.rawDate
                          ? 'border-sky-500 bg-sky-50/55 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400 font-bold'
                          : 'border-slate-200 dark:border-slate-850 hover:border-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/30'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{day.dayName.slice(0,3)}</span>
                      <span className="text-xl font-bold font-display text-slate-850 dark:text-white leading-tight">{day.dayNum}</span>
                      <span className="text-[10px] text-slate-400">{day.month}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots Selector */}
              {selectedDate && (
                <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6 animate-in fade-in duration-200">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-sky-500" />
                    <span>Select Time Slot</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-2.5">
                    {selectedDayInfo?.slots.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-3 px-2 rounded-xl text-center text-xs font-semibold border transition-colors cursor-pointer ${
                          selectedSlot === slot
                            ? 'border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-500/20'
                            : 'border-slate-200 dark:border-slate-800 text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  disabled={!selectedDate || !selectedSlot}
                  onClick={() => setStep(2)}
                  className="px-5 py-3 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
                >
                  <span>Next: Patient Info</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PATIENT INFO FORM */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">
                  Patient Information
                </h3>
                <p className="text-xs text-slate-400">
                  Input details regarding symptoms and attach relevant health files.
                </p>
              </div>

              <div className="space-y-4">
                {/* Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Patient Full Name
                    </label>
                    <input
                      type="text"
                      value={patientInfo.name}
                      onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={patientInfo.phone}
                      onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Medical Issues & Symptoms
                  </label>
                  <textarea
                    value={patientInfo.notes}
                    onChange={(e) => setPatientInfo({ ...patientInfo, notes: e.target.value })}
                    rows="3"
                    placeholder="Briefly describe what symptoms you are experiencing..."
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-sky-500"
                  ></textarea>
                </div>

                {/* Simulated Medical Records Upload */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Attach Previous Records (Optional)
                  </label>
                  <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors relative">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Drag files here or click to select
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">PDF, PNG, JPG up to 10MB</p>
                  </div>

                  {uploadedFile && (
                    <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-750 flex items-center justify-between text-xs animate-in slide-in-from-top-2 duration-150">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-sky-500" />
                        <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[200px]">
                          {uploadedFile}
                        </span>
                      </div>
                      <div className="w-24 bg-slate-200 dark:bg-slate-750 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-teal-500 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Back
                </button>
                <button
                  disabled={!patientInfo.name.trim()}
                  onClick={() => setStep(3)}
                  className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-sky-100 dark:shadow-none transition-colors cursor-pointer"
                >
                  <span>Next: Payment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT & SUMMARY */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white">
                  Payment Method Selection
                </h3>
                <p className="text-xs text-slate-400">
                  Pick a billing method to settle your consultation fees.
                </p>
              </div>

              {/* Payment selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'card', label: 'Credit Card', desc: 'Secure payment via Stripe' },
                  { id: 'paypal', label: 'PayPal Account', desc: 'Settle via PayPal wallet' },
                  { id: 'insurance', label: 'Insurance Policy', desc: 'Submit claim details' }
                ].map((pm) => (
                  <button
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                      paymentMethod === pm.id
                        ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/20'
                        : 'border-slate-200 dark:border-slate-850 hover:border-slate-350'
                    }`}
                  >
                    <span className="font-display font-bold text-sm text-slate-800 dark:text-white block mb-1">
                      {pm.label}
                    </span>
                    <span className="text-[10px] text-slate-400 leading-snug block">
                      {pm.desc}
                    </span>
                  </button>
                ))}
              </div>

              {/* Payment details inputs */}
              {paymentMethod === 'card' && (
                <div className="bg-slate-50 dark:bg-slate-850/40 p-4 border border-slate-100 dark:border-slate-800/40 rounded-2xl space-y-3.5 animate-in fade-in duration-150">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Card Number</label>
                      <input type="text" placeholder="4111 2222 3333 4444" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Cardholder Name</label>
                      <input type="text" defaultValue="Alex Johnson" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs text-center" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">CVC / CVV</label>
                      <input type="password" placeholder="•••" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs text-center" />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'insurance' && (
                <div className="bg-slate-50 dark:bg-slate-850/40 p-4 border border-slate-100 dark:border-slate-800/40 rounded-2xl space-y-3.5 animate-in fade-in duration-150">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Insurance Provider</label>
                      <input type="text" placeholder="e.g. BlueCross BlueShield" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Policy ID Number</label>
                      <input type="text" placeholder="e.g. BCBS-998877665" className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2 text-xs" />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 cursor-pointer"
                >
                  Back
                </button>
                <button
                  onClick={handleCompleteBooking}
                  className="px-5 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-teal-100 dark:shadow-none transition-colors cursor-pointer"
                >
                  <span>Complete Booking & Settle</span>
                  <CheckCircle className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS SCREEN */}
          {step === 4 && (
            <div className="text-center py-8 space-y-6">
              
              {/* Checkmark icon */}
              <div className="h-20 w-20 rounded-full bg-teal-50 dark:bg-teal-950/20 text-teal-500 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle className="h-12 w-12" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white">
                  Appointment Confirmed!
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Your slot has been registered with {doctor.name}. A confirmation email has been dispatched.
                </p>
              </div>

              {/* Code */}
              <div className="bg-slate-50 dark:bg-slate-850 p-4 border border-slate-100 dark:border-slate-750 rounded-2xl max-w-sm mx-auto flex flex-col items-center gap-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Booking Reference</span>
                <span className="text-lg font-extrabold text-sky-500 font-mono tracking-wide uppercase">
                  {bookingResult?.id || 'HH-312984'}
                </span>
                <div className="border-t border-slate-200/50 dark:border-slate-700/50 w-full my-2"></div>
                <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  {selectedDate} at {selectedSlot}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    triggerToast('Calendar', 'Simulated calendar export.', 'info');
                  }}
                  className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300"
                >
                  Export to Google Calendar
                </button>
                <Link
                  to="/dashboard/patient"
                  className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-sky-100 dark:shadow-none transition-colors"
                >
                  Go to Patient Dashboard
                </Link>
              </div>

            </div>
          )}

        </div>

        {/* Right Side: Appointment Checkout Summary Card */}
        {step < 4 && (
          <div className="md:col-span-4 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-5 text-left">
            
            {/* Header Doctor Card preview */}
            <div className="flex gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="h-12 w-12 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <span className="text-[9px] uppercase font-bold text-sky-500 tracking-wider">
                  {doctor.specialty}
                </span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{doctor.name}</h4>
                <p className="text-[10px] text-slate-400 truncate leading-relaxed">{doctor.hospital}</p>
              </div>
            </div>

            {/* Selection Preview */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <CalendarIcon className="h-4 w-4 text-slate-400" />
                <span>Date: <strong className="text-slate-850 dark:text-slate-200">{selectedDate || 'Select Date'}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <Clock className="h-4 w-4 text-slate-400" />
                <span>Time: <strong className="text-slate-850 dark:text-slate-200">{selectedSlot || 'Select Slot'}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                <User className="h-4 w-4 text-slate-400" />
                <span>Patient: <strong className="text-slate-850 dark:text-slate-200">{patientInfo.name}</strong></span>
              </div>
            </div>

            {/* Coupons box */}
            {step === 3 && (
              <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Apply Promo Code</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="HEALTH50"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-grow bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-center font-bold tracking-widest text-slate-850 dark:text-white"
                  />
                  <button
                    type="submit"
                    className="bg-slate-800 hover:bg-slate-750 dark:bg-slate-800 text-white rounded-xl px-3 py-1.5 text-xs font-semibold flex items-center justify-center"
                  >
                    <Ticket className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-[9px] text-slate-400 leading-snug">
                  Use coupon <strong className="text-sky-500">HEALTH50</strong> to get 50% off.
                </p>
              </form>
            )}

            {/* Bill calculator breakdown */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2.5">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Consultation Fee</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Service Fee</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">${serviceFee}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between items-center text-xs text-emerald-500 font-semibold bg-emerald-50 dark:bg-emerald-950/20 px-2 py-1.5 rounded-lg border border-emerald-100/50 dark:border-emerald-900/10">
                  <span>Discount (50%)</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="border-t border-slate-100 dark:border-slate-800/80 pt-3 flex justify-between items-center text-sm font-bold text-slate-800 dark:text-white">
                <span>Total</span>
                <span className="font-mono text-base">${total}</span>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
