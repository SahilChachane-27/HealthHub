export const mockPatientData = {
  profile: {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 019-2834',
    dob: '1992-08-14',
    gender: 'Male',
    bloodGroup: 'O+',
    address: '128 Pinecrest Ave, Seattle, WA',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    vitals: {
      bloodPressure: '120/80 mmHg',
      heartRate: '72 bpm',
      temperature: '98.6 °F',
      glucose: '95 mg/dL',
      weight: '78 kg',
      height: '180 cm',
      bmi: '24.1'
    }
  },
  appointments: [
    {
      id: 'apt-101',
      doctorId: 'doc-1',
      doctorName: 'Dr. Marcus Sterling',
      specialty: 'Cardiology',
      doctorPhoto: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
      date: '2026-07-10',
      time: '10:30 AM',
      status: 'Upcoming',
      type: 'In-Person Visit',
      patientNotes: 'Routine follow-up regarding cardiovascular health and exercise routines.',
      fee: 150
    },
    {
      id: 'apt-102',
      doctorId: 'doc-3',
      doctorName: 'Dr. Sophia Martinez',
      specialty: 'Dermatology',
      doctorPhoto: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
      date: '2026-07-15',
      time: '02:00 PM',
      status: 'Upcoming',
      type: 'Video Consultation',
      patientNotes: 'Follow-up on skin rash ointment results.',
      fee: 125
    },
    {
      id: 'apt-103',
      doctorId: 'doc-6',
      doctorName: 'Dr. Alisha Patel',
      specialty: 'General Medicine',
      doctorPhoto: 'https://images.unsplash.com/photo-1622908007234-a36ecb6094cf?auto=format&fit=crop&w=400&q=80',
      date: '2026-06-12',
      time: '09:00 AM',
      status: 'Completed',
      type: 'In-Person Visit',
      patientNotes: 'Annual general body check-up.',
      fee: 80
    },
    {
      id: 'apt-104',
      doctorId: 'doc-2',
      doctorName: 'Dr. Elena Rostova',
      specialty: 'Pediatrics',
      doctorPhoto: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=400&q=80',
      date: '2026-05-04',
      time: '11:00 AM',
      status: 'Completed',
      type: 'In-Person Visit',
      patientNotes: 'Check-up for son’s vaccination schedule.',
      fee: 110
    }
  ],
  prescriptions: [
    {
      id: 'rx-201',
      doctorName: 'Dr. Alisha Patel',
      specialty: 'General Medicine',
      date: '2026-06-12',
      diagnosis: 'Mild Hypertension & Vitamin D Deficiency',
      medications: [
        { name: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days', instructions: 'Take in the morning with food' },
        { name: 'Vitamin D3 2000 IU', dosage: '1 capsule daily', duration: '60 days', instructions: 'Take with lunch' }
      ]
    },
    {
      id: 'rx-202',
      doctorName: 'Dr. Sophia Martinez',
      specialty: 'Dermatology',
      date: '2026-05-18',
      diagnosis: 'Contact Dermatitis',
      medications: [
        { name: 'Hydrocortisone 1% Cream', dosage: 'Apply twice daily', duration: '7 days', instructions: 'Apply thinly to affected areas only' },
        { name: 'Cetirizine 10mg', dosage: '1 tablet nightly', duration: '10 days', instructions: 'Take before sleeping' }
      ]
    }
  ],
  medicalRecords: [
    { id: 'rec-301', name: 'Annual Blood Panel Results', date: '2026-06-13', type: 'Lab Report', doctor: 'Dr. Alisha Patel', fileUrl: '#' },
    { id: 'rec-302', name: 'ECG Cardiac Report', date: '2026-04-18', type: 'Diagnostic Imaging', doctor: 'Dr. Marcus Sterling', fileUrl: '#' },
    { id: 'rec-303', name: 'Childhood Immunization Card', date: '2026-05-04', type: 'Vaccination Record', doctor: 'Dr. Elena Rostova', fileUrl: '#' }
  ],
  billing: [
    { id: 'inv-401', description: 'Consultation Fee - Dr. Alisha Patel', date: '2026-06-12', amount: 80, status: 'Paid', method: 'Visa Credit Card' },
    { id: 'inv-402', description: 'Lab Testing - Blood Panel Profile', date: '2026-06-13', amount: 120, status: 'Paid', method: 'Insurance Co-Pay' },
    { id: 'inv-403', description: 'Consultation Fee - Dr. Sophia Martinez', date: '2026-05-18', amount: 125, status: 'Paid', method: 'PayPal' },
    { id: 'inv-404', description: 'Pending Charge - Dr. Marcus Sterling', date: '2026-07-10', amount: 150, status: 'Unpaid', method: 'Pending' }
  ],
  notifications: [
    { id: 'ntf-501', title: 'Appointment Confirmed', message: 'Your appointment with Dr. Marcus Sterling is confirmed for July 10 at 10:30 AM.', date: '2026-07-04', read: false },
    { id: 'ntf-502', title: 'Prescription Uploaded', message: 'Dr. Alisha Patel uploaded a new digital prescription for your Vitamin D course.', date: '2026-06-12', read: true },
    { id: 'ntf-503', title: 'Billing Generated', message: 'Invoice inv-402 has been settled via insurance co-pay.', date: '2026-06-13', read: true }
  ]
};
