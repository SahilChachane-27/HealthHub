import React from 'react';
import { Accordion } from '../../components/ui/Accordion';
import { HelpCircle } from 'lucide-react';

export const FAQ = () => {
  const faqItems = [
    {
      title: 'How do I book a doctor appointment on HealthHub?',
      content: 'Navigating our portal is simple. Go to the "Find Doctors" section, filter by specialty or consultation fee, select your preferred doctor, select an available date and time slot from their schedule, enter patient credentials, and click "Complete Booking". Your schedule will update instantly in your dashboard.'
    },
    {
      title: 'Is the telehealth video consultation secure and confidential?',
      content: 'Absolutely. All consultation channels use secure simulated peer-to-peer tunnels. We prioritize patient confidentiality and HIPPA-compliant layouts, ensuring no patient audio or video logs are ever recorded or leaked.'
    },
    {
      title: 'Where can I find my digital prescriptions (Rx) and medical invoices?',
      content: 'Once logged in as a Patient, switch to your "Patient Dashboard". The "Prescriptions" tab displays all medicine guidelines written by physicians. The "Bills & Payments" tab displays invoices, letting you settle pending fees with ease.'
    },
    {
      title: 'How can I cancel or reschedule my appointment?',
      content: 'Go to your Patient Dashboard and find your upcoming appointments. Click "Cancel" to instantly cancel and release the slot. To reschedule, cancel the active booking first and repeat the search-booking process for a new slot.'
    },
    {
      title: 'What should I do in case of a critical medical emergency?',
      content: 'HealthHub is a scheduling and video consult platform. If you are experiencing acute physical distress, chest pain, severe bleeding, or suspect stroke symptoms, please dial (800) 555-0199 or go directly to the nearest hospital emergency room.'
    }
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2.5 max-w-xl mx-auto mb-10">
        <div className="h-12 w-12 bg-sky-50 dark:bg-sky-950/20 text-sky-500 rounded-full flex items-center justify-center mx-auto">
          <HelpCircle className="h-6 w-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white font-display tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Got questions? We have answers. If you don't find what you need, feel free to contact us.
        </p>
      </div>

      <Accordion items={faqItems} />
    </div>
  );
};
