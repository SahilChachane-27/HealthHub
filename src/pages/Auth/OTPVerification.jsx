import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Activity, ArrowLeft, RefreshCw, Key } from 'lucide-react';

export const OTPVerification = () => {
  const { setUserRole, triggerToast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  
  const email = location.state?.email || 'alex.johnson@example.com';
  const name = location.state?.name || 'Alex Johnson';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);

  // Countdown timer effect
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Shift focus to next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Shift focus back on backspace
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').slice(0, 6).split('');
    const newOtp = [...otp];
    
    pasteData.forEach((char, idx) => {
      if (!isNaN(char) && idx < 6) {
        newOtp[idx] = char;
      }
    });
    setOtp(newOtp);
    
    // Focus last filled or last cell
    const focusIdx = Math.min(pasteData.length, 5);
    inputRefs.current[focusIdx].focus();
  };

  const handleResend = () => {
    setIsResending(true);
    setTimeout(() => {
      setTimer(59);
      setIsResending(false);
      triggerToast('OTP Resent', `A new 6-digit code has been sent to ${email}`, 'info');
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      triggerToast('Invalid Code', 'Please enter all 6 digits of the OTP.', 'error');
      return;
    }

    // Simulate validation and auto login
    setUserRole('Patient');
    triggerToast('Verification Successful', `Welcome, ${name}! Your account is now verified.`, 'success');
    navigate('/dashboard/patient');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden border border-slate-200/50 dark:border-slate-800 p-8 sm:p-10 animate-in fade-in duration-200">
        
        <div className="mb-6 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white mb-4">
            <Activity className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white font-display">
            Two-Step Verification
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            We sent a verification code to
          </p>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5 break-all">
            {email}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* OTP Grid */}
          <div className="flex justify-between gap-2.5" onPaste={handlePaste}>
            {otp.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength="1"
                value={digit}
                ref={(el) => (inputRefs.current[idx] = el)}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className="w-12 h-14 bg-slate-50 text-slate-800 dark:bg-slate-800 dark:text-white rounded-xl text-center text-xl font-bold border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all font-mono"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-3.5 font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-sky-100 dark:shadow-none cursor-pointer"
          >
            <Key className="h-4 w-4" />
            <span>Verify & Proceed</span>
          </button>
        </form>

        {/* Resend Action */}
        <div className="mt-6 text-center">
          {timer > 0 ? (
            <p className="text-sm text-slate-500">
              Resend code in <strong className="text-slate-700 dark:text-slate-300 font-mono">0:{timer < 10 ? `0${timer}` : timer}</strong>
            </p>
          ) : (
            <button
              onClick={handleResend}
              disabled={isResending}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-600 focus:outline-none"
            >
              {isResending ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  <span>Resending...</span>
                </>
              ) : (
                <span>Resend Verification Code</span>
              )}
            </button>
          )}
        </div>

        <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-5 text-center">
          <button
            onClick={() => navigate('/auth/signup')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-sky-500"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Registration</span>
          </button>
        </div>

      </div>
    </div>
  );
};
