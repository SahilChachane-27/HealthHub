import React from 'react';
import { Heart, Shield, Award, Users, CheckCircle } from 'lucide-react';

export const AboutUs = () => {
  const values = [
    { icon: Heart, title: 'Patient-First Focus', desc: 'Every feature is designed to prioritize patient safety, scheduling simplicity, and high accessibility.' },
    { icon: Shield, title: 'Confidentiality & Privacy', desc: 'Secure simulated encryption pipelines safeguard digital prescriptions, logs, and telehealth consults.' },
    { icon: Award, title: 'Clinical Quality Excellence', desc: 'We only present board-certified medical professionals carrying validated qualifications and clinical awards.' }
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-16 text-left">
      
      {/* Introduction */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-wider text-sky-500 font-display">
            About Our Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-805 dark:text-white font-display tracking-tight leading-tight">
            Bridging Clinical Excellence <br />
            & Modern Healthcare Technology
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            HealthHub is a premium Doctor Appointment Booking and Telehealth dashboard. We connect patients directly with verified physicians across dozens of specializations. 
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            By integrating symptom analysis, slot reservations, prescription storage, and video calling simulators, we empower you to take active control of your wellness.
          </p>
        </div>

        {/* Visual Mockups Stats */}
        <div className="bg-sky-500 text-white rounded-3xl p-8 space-y-6 relative overflow-hidden shadow-xl">
          <div className="space-y-4 relative z-10">
            <h3 className="font-display font-extrabold text-2xl text-amber-200">Our Milestones</h3>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <span className="text-3xl font-extrabold font-display block">10,000+</span>
                <span className="text-[10px] text-sky-100 uppercase font-semibold">Patients Serviced</span>
              </div>
              <div>
                <span className="text-3xl font-extrabold font-display block">500+</span>
                <span className="text-[10px] text-sky-100 uppercase font-semibold">Specialists Certified</span>
              </div>
              <div>
                <span className="text-3xl font-extrabold font-display block">14+</span>
                <span className="text-[10px] text-sky-100 uppercase font-semibold">Clinical Departments</span>
              </div>
              <div>
                <span className="text-3xl font-extrabold font-display block">99.8%</span>
                <span className="text-[10px] text-sky-100 uppercase font-semibold">Satisfaction Rate</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 h-40 w-40 bg-sky-400 rounded-full blur-3xl opacity-50 translate-x-12 -translate-y-12"></div>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-8 border-t border-slate-100 dark:border-slate-800/80 pt-12">
        <h2 className="text-2xl font-bold text-slate-850 dark:text-white font-display text-center">Our Core Values</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl p-6 space-y-3 shadow-sm">
                <div className="h-10 w-10 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-xl flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-extrabold text-sm text-slate-800 dark:text-white">{v.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
