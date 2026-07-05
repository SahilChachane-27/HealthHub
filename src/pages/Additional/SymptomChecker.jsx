import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  Heart, Activity, Brain, ShieldAlert, ArrowLeft, ArrowRight, RotateCcw, CheckSquare, Square, Info 
} from 'lucide-react';

export const SymptomChecker = () => {
  const navigate = useNavigate();
  const { triggerToast } = useApp();
  
  // Quiz states
  const [step, setStep] = useState(1);
  const [age, setAge] = useState(30);
  const [gender, setGender] = useState('Male');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [severity, setSeverity] = useState('Mild');
  const [duration, setDuration] = useState('1-3 days');

  const symptomsList = [
    { id: 'fever', label: 'Fever or Chills' },
    { id: 'headache', label: 'Headache' },
    { id: 'cough', label: 'Dry or Wet Cough' },
    { id: 'sore_throat', label: 'Sore Throat' },
    { id: 'rash', label: 'Skin Rash or Itchiness' },
    { id: 'fatigue', label: 'General Fatigue / Weakness' },
    { id: 'breath', label: 'Shortness of Breath' },
    { id: 'joint_pain', label: 'Joint or Muscle Aches' }
  ];

  const handleToggleSymptom = (id) => {
    setSelectedSymptoms(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setStep(1);
    setAge(30);
    setGender('Male');
    setSelectedSymptoms([]);
    setSeverity('Mild');
    setDuration('1-3 days');
  };

  // Diagnostic algorithm simulation
  const getAnalysis = () => {
    const results = {
      condition: 'Mild Viral Syncytium or Common Cold',
      urgency: 'Routine Care',
      advice: 'Rest, hydrate, and use over-the-counter medicine to relieve fever/body aches. Monitor temperature regularly.',
      specialty: 'General Medicine',
      emergency: false
    };

    const hasFever = selectedSymptoms.includes('fever');
    const hasCough = selectedSymptoms.includes('cough');
    const hasThroat = selectedSymptoms.includes('sore_throat');
    const hasHeadache = selectedSymptoms.includes('headache');
    const hasRash = selectedSymptoms.includes('rash');
    const hasBreath = selectedSymptoms.includes('breath');
    const hasJoints = selectedSymptoms.includes('joint_pain');

    if (hasBreath || severity === 'Severe') {
      results.condition = 'Acute Respiratory Distress / Pulmonary Congestion';
      results.urgency = 'Immediate emergency care required';
      results.advice = 'Please do not use self-care. Dial emergency dispatch immediately or proceed to the nearest trauma unit.';
      results.specialty = 'Cardiology';
      results.emergency = true;
    } else if (hasRash) {
      results.condition = 'Allergic Dermatitis or Contact Rash';
      results.urgency = 'Dermatologist visit recommended';
      results.advice = 'Avoid applying scented soaps. Use cool compresses to relieve itchiness. Seek skin barrier assessment.';
      results.specialty = 'Dermatology';
    } else if (hasFever && hasJoints && selectedSymptoms.length > 2) {
      results.condition = 'Viral Flu or Acute Influenza';
      results.urgency = 'Family physician consultation';
      results.advice = 'Rest, isolate from family, monitor temperature, and take paracetamol if temperature exceeds 101°F.';
      results.specialty = 'General Medicine';
    } else if (hasHeadache && !hasFever) {
      results.condition = 'Tension Headache or Early Migraine Aura';
      results.urgency = 'Rest & Neurology review';
      results.advice = 'Rest in a quiet, dark room. Limit screen time, drink fluids, and monitor for aura symptoms.';
      results.specialty = 'Neurology';
    }

    return results;
  };

  const analysis = getAnalysis();

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-left space-y-1">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          AI Symptom Checker
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          A step-by-step diagnostic questionnaire UI aiding in care direction.
        </p>
      </div>

      {/* Main card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm text-left relative overflow-hidden">
        
        {/* Progress header */}
        {step < 4 && (
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4 mb-6 text-xs text-slate-400 font-semibold">
            <span>Diagnostic steps</span>
            <span>Step {step} of 3</span>
          </div>
        )}

        {/* STEP 1: DEMOGRAPHICS */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-white">Basic Profile</h3>
              <p className="text-xs text-slate-400">Demographic info assists in framing diagnostic logic.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Age: {age} Years</label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Biological Gender</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Male', 'Female'].map((g) => (
                    <button
                      key={g}
                      onClick={() => setGender(g)}
                      className={`py-3 rounded-2xl border font-semibold text-xs transition-all cursor-pointer ${
                        gender === g
                          ? 'border-sky-500 bg-sky-50/50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-350'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: SYMPTOMS CHECK */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-white">Active Symptoms</h3>
              <p className="text-xs text-slate-400">Select all symptoms you are currently feeling.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {symptomsList.map((sym) => {
                const isSelected = selectedSymptoms.includes(sym.id);
                return (
                  <button
                    key={sym.id}
                    onClick={() => handleToggleSymptom(sym.id)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-650 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/30'
                    }`}
                  >
                    {isSelected ? <CheckSquare className="h-4.5 w-4.5 text-sky-500" /> : <Square className="h-4.5 w-4.5 text-slate-350" />}
                    <span className="text-xs">{sym.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400"
              >
                Back
              </button>
              <button
                disabled={selectedSymptoms.length === 0}
                onClick={() => setStep(3)}
                className="px-5 py-3 bg-sky-500 hover:bg-sky-600 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-lg shadow-sky-100 dark:shadow-none transition-colors"
              >
                <span>Analyze Severity</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SEVERITY GRADE */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-lg text-slate-850 dark:text-white">Severity & Duration</h3>
              <p className="text-xs text-slate-400">Rate the duration and impact of symptoms.</p>
            </div>

            <div className="space-y-5">
              {/* Severity */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Severity Grade</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Mild', 'Moderate', 'Severe'].map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setSeverity(sev)}
                      className={`py-3 rounded-2xl border font-semibold text-xs cursor-pointer transition-all ${
                        severity === sev
                          ? 'border-sky-500 bg-sky-50/50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-350'
                      }`}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Duration</label>
                <div className="grid grid-cols-3 gap-3">
                  {['1-3 days', '4-7 days', '1 week+'].map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setDuration(dur)}
                      className={`py-3 rounded-2xl border font-semibold text-xs cursor-pointer transition-all ${
                        duration === dur
                          ? 'border-sky-500 bg-sky-50/50 text-sky-600 dark:bg-sky-950/20 dark:text-sky-400'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-350'
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400"
              >
                Back
              </button>
              <button
                onClick={() => {
                  triggerToast('Analysis Finished', 'Diagnostic logs processed.', 'success');
                  setStep(4);
                }}
                className="px-5 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-lg shadow-teal-100 dark:shadow-none transition-colors"
              >
                <span>Get Report</span>
                <Brain className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: DIAGNOSTIC ANALYSIS */}
        {step === 4 && (
          <div className="space-y-6 animate-in zoom-in-95 duration-200">
            
            <div className="text-center space-y-2">
              <div className="h-14 w-14 bg-teal-50 dark:bg-teal-950/20 text-teal-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Brain className="h-7 w-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-slate-850 dark:text-white">AI Care Advisory Report</h3>
              <p className="text-xs text-slate-400">This does not substitute for actual professional medical diagnoses.</p>
            </div>

            {/* Analysis details */}
            <div className="bg-slate-50 dark:bg-slate-850/40 border border-slate-100 dark:border-slate-800/40 rounded-2xl p-5 space-y-4">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block">Assessed Potential Condition</span>
                <span className="text-base font-extrabold text-slate-800 dark:text-white mt-1 block">
                  {analysis.condition}
                </span>
              </div>
              
              <div className="flex gap-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block">Triage Status</span>
                  <span className={`text-xs font-bold block mt-0.5 ${analysis.emergency ? 'text-rose-500' : 'text-sky-500'}`}>
                    {analysis.urgency}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block">Recommended Clinic</span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-350 block mt-0.5">
                    {analysis.specialty} Department
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-200/50 dark:border-slate-700/50 pt-3">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-1">Care Advice</span>
                <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                  {analysis.advice}
                </p>
              </div>
            </div>

            {/* Emergency Warning */}
            {analysis.emergency && (
              <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-2xl p-4 flex gap-3 text-xs leading-relaxed text-rose-700 dark:text-rose-400 font-medium">
                <ShieldAlert className="h-5 w-5 text-rose-500 flex-shrink-0 animate-bounce mt-0.5" />
                <p>
                  Severe breathing difficulties or physical pressure require emergency intervention. Please dial <strong>(800) 555-0199</strong> or seek immediate help.
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleReset}
                className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Test Again</span>
              </button>
              
              {!analysis.emergency && (
                <Link
                  to={`/doctors?specialty=${analysis.specialty}`}
                  className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-sky-100 dark:shadow-none transition-all flex items-center justify-center gap-1"
                >
                  <span>Book {analysis.specialty} Doctor</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
