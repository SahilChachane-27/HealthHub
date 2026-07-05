export const mockDoctors = [
  {
    id: 'doc-1',
    name: 'Dr. Marcus Sterling',
    specialty: 'Cardiology',
    qualification: 'MD, FACC (Harvard Medical School)',
    experience: 15,
    fee: 150,
    hospital: 'Sterling Heart & Vascular Institute',
    rating: 4.9,
    reviewsCount: 142,
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Marcus Sterling is a board-certified cardiologist with over 15 years of experience specializing in preventive cardiology, interventional cardiology, and cardiovascular disease management. He is dedicated to providing personalized care to keep your heart healthy.',
    education: [
      'Fellowship in Cardiovascular Medicine - Johns Hopkins Hospital',
      'Residency in Internal Medicine - Massachusetts General Hospital',
      'Doctor of Medicine (MD) - Harvard Medical School'
    ],
    experienceDetails: [
      'Chief Cardiologist - Sterling Heart Clinic (2018 - Present)',
      'Associate Professor of Cardiology - Boston University (2014 - 2018)',
      'Attending Cardiologist - Massachusetts General Hospital (2011 - 2014)'
    ],
    languages: ['English', 'German'],
    awards: [
      'American Heart Association Excellence Award (2022)',
      'Top Cardiologist of the Year - Boston Magazine (2020, 2021)'
    ],
    slots: {
      'Monday': ['09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:00 PM'],
      'Tuesday': ['09:30 AM', '10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM'],
      'Wednesday': ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
      'Thursday': ['10:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '03:00 PM'],
      'Friday': ['09:00 AM', '10:00 AM', '11:00 AM', '01:30 PM', '04:30 PM']
    },
    reviews: [
      {
        id: 'rev-1-1',
        patientName: 'Sarah Jenkins',
        rating: 5,
        date: '2026-06-15',
        comment: 'Dr. Sterling is extremely knowledgeable and patient. He explained my diagnostic reports very clearly and helped put my mind at ease. Highly recommended!'
      },
      {
        id: 'rev-1-2',
        patientName: 'James Chen',
        rating: 4.8,
        date: '2026-05-20',
        comment: 'Very professional clinic. The wait time was minimal and Dr. Sterling was thorough with the examination.'
      }
    ]
  },
  {
    id: 'doc-2',
    name: 'Dr. Elena Rostova',
    specialty: 'Pediatrics',
    qualification: 'MD, FAAP (Stanford University School of Medicine)',
    experience: 12,
    fee: 110,
    hospital: 'St. Jude Children\'s Hospital & Clinic',
    rating: 4.8,
    reviewsCount: 98,
    photo: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Elena Rostova is a compassionate pediatrician who strives to partner with families to support the physical and emotional growth of their children. From newborns to adolescents, she offers comprehensive pediatric care with a gentle touch.',
    education: [
      'Residency in Pediatrics - Stanford Children\'s Health',
      'Doctor of Medicine (MD) - Stanford University School of Medicine',
      'BS in Biology - University of California, Berkeley'
    ],
    experienceDetails: [
      'Lead Pediatrician - St. Jude Children\'s Clinic (2019 - Present)',
      'Attending Pediatrician - Stanford Children\'s Health (2014 - 2019)'
    ],
    languages: ['English', 'Russian', 'Spanish'],
    awards: [
      'Outstanding Pediatrician Achievement Award (2021)',
      'Compassionate Doctor Recognition (2019)'
    ],
    slots: {
      'Monday': ['08:30 AM', '09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:00 PM'],
      'Wednesday': ['08:30 AM', '09:30 AM', '10:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'],
      'Thursday': ['09:00 AM', '10:00 AM', '11:30 AM', '01:00 PM', '03:30 PM'],
      'Friday': ['08:30 AM', '09:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
    },
    reviews: [
      {
        id: 'rev-2-1',
        patientName: 'Emma Watson',
        rating: 5,
        date: '2026-06-28',
        comment: 'Dr. Rostova is amazing with my toddler! She makes visits fun and stressful-free for the kids. Absolute gold standard of care.'
      }
    ]
  },
  {
    id: 'doc-3',
    name: 'Dr. Sophia Martinez',
    specialty: 'Dermatology',
    qualification: 'MD, FAAD (Yale School of Medicine)',
    experience: 10,
    fee: 125,
    hospital: 'Radiant Skin & Laser Center',
    rating: 4.7,
    reviewsCount: 115,
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Sophia Martinez specializes in general, surgical, and cosmetic dermatology. She provides expert care for conditions including acne, eczema, psoriasis, skin cancer checks, and advanced anti-aging treatments.',
    education: [
      'Residency in Dermatology - Yale New Haven Hospital',
      'Doctor of Medicine (MD) - Yale School of Medicine',
      'BS in Biochemistry - University of Miami'
    ],
    experienceDetails: [
      'Founder & Medical Director - Radiant Skin & Laser Center (2020 - Present)',
      'Staff Dermatologist - Manhattan Dermatology Group (2016 - 2020)'
    ],
    languages: ['English', 'Spanish'],
    awards: [
      'AADA Young Dermatologist Award (2018)',
      'Top Medical Specialist - New York Health (2023)'
    ],
    slots: {
      'Tuesday': ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Wednesday': ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'],
      'Thursday': ['01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']
    },
    reviews: [
      {
        id: 'rev-3-1',
        patientName: 'Michael Brown',
        rating: 5,
        date: '2026-06-10',
        comment: 'Solved my chronic skin condition that three other doctors could not figure out. Dr. Martinez is exceptionally sharp and kind.'
      }
    ]
  },
  {
    id: 'doc-4',
    name: 'Dr. David Kim',
    specialty: 'Orthopedics',
    qualification: 'MD, FAAOS (Columbia University College of Physicians)',
    experience: 18,
    fee: 160,
    hospital: 'Apex Joint & Spine Specialist Center',
    rating: 4.9,
    reviewsCount: 210,
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. David Kim is a leading orthopedic surgeon specializing in joint replacement, sports medicine, and minimally invasive reconstructive surgery. Over his 18-year career, he has helped thousands of patients regain mobility and live pain-free.',
    education: [
      'Fellowship in Sports Medicine & Joint Reconstruction - Hospital for Special Surgery, NY',
      'Residency in Orthopaedic Surgery - New York-Presbyterian Hospital',
      'Doctor of Medicine (MD) - Columbia University College of Physicians and Surgeons'
    ],
    experienceDetails: [
      'Senior Orthopedic Surgeon - Apex Joint Clinic (2015 - Present)',
      'Consultant Orthopedic Surgeon - NY Orthopedic Care (2008 - 2015)'
    ],
    languages: ['English', 'Korean'],
    awards: [
      'Lifetime Achievement in Sports Medicine (2024)',
      'Best Orthopedic Surgeon - Tri-State Area (2021)'
    ],
    slots: {
      'Monday': ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'],
      'Tuesday': ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM'],
      'Thursday': ['01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']
    },
    reviews: [
      {
        id: 'rev-4-1',
        patientName: 'Richard Miller',
        rating: 5,
        date: '2026-07-01',
        comment: 'Dr. Kim performed my knee replacement surgery last year, and I am back to hiking pain-free! Absolute master of his craft.'
      }
    ]
  },
  {
    id: 'doc-5',
    name: 'Dr. Arthur Pendelton',
    specialty: 'Neurology',
    qualification: 'MD, PhD (University of Pennsylvania)',
    experience: 20,
    fee: 180,
    hospital: 'Neuro Care & Brain Research Center',
    rating: 4.8,
    reviewsCount: 86,
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Arthur Pendelton is an acclaimed neurologist and clinical researcher. He treats a wide range of neurological disorders, including migraines, epilepsy, Parkinson\'s disease, Alzheimer\'s disease, and multiple sclerosis, integrating the latest cutting-edge therapies.',
    education: [
      'Fellowship in Neuro-immunology - Mayo Clinic',
      'Doctorate in Neuroscience - University of Pennsylvania',
      'Doctor of Medicine (MD) - Perelman School of Medicine'
    ],
    experienceDetails: [
      'Director of Neurology - Neuro Care Center (2012 - Present)',
      'Head Researcher - Brain Health Foundation (2006 - 2012)'
    ],
    languages: ['English', 'French'],
    awards: [
      'Brain Research Foundation Pioneer Award (2019)',
      'Distinguished Clinical Neurology Educator (2017)'
    ],
    slots: {
      'Wednesday': ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Friday': ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM']
    },
    reviews: [
      {
        id: 'rev-5-1',
        patientName: 'Linda Evans',
        rating: 4.9,
        date: '2026-06-20',
        comment: 'Extremely thorough neurological evaluation. He spent over an hour listening to my symptoms and designing a custom management plan.'
      }
    ]
  },
  {
    id: 'doc-6',
    name: 'Dr. Alisha Patel',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (Johns Hopkins University School of Medicine)',
    experience: 8,
    fee: 80,
    hospital: 'Beacon Primary Care Clinics',
    rating: 4.6,
    reviewsCount: 165,
    photo: 'https://images.unsplash.com/photo-1622908007234-a36ecb6094cf?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Alisha Patel is a primary care physician who believes in holistic wellness and preventive medicine. She offers comprehensive medical consultations, diagnostic wellness examinations, management of chronic illnesses, and healthy lifestyle counselling.',
    education: [
      'Residency in Family Medicine - Johns Hopkins Hospital',
      'Doctor of Medicine (MD) - Johns Hopkins School of Medicine',
      'BS in Health Sciences - Georgetown University'
    ],
    experienceDetails: [
      'Primary Care Physician - Beacon Clinics (2021 - Present)',
      'Resident Practitioner - Johns Hopkins Family Practice (2018 - 2021)'
    ],
    languages: ['English', 'Gujarati', 'Hindi'],
    awards: [
      'Beacon Clinics Primary Care Doctor of the Year (2024)',
      'Community Health Service Award (2020)'
    ],
    slots: {
      'Monday': ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Tuesday': ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Wednesday': ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Thursday': ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'],
      'Friday': ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM']
    },
    reviews: [
      {
        id: 'rev-6-1',
        patientName: 'David Lee',
        rating: 4.5,
        date: '2026-06-25',
        comment: 'Very polite, friendly, and spends quality time answering questions. An excellent general doctor.'
      }
    ]
  },
  {
    id: 'doc-7',
    name: 'Dr. Rebecca Vance',
    specialty: 'Gynaecology',
    qualification: 'MD, FACOG (University of Chicago Pritzker)',
    experience: 14,
    fee: 130,
    hospital: 'Vance Women\'s Wellness Center',
    rating: 4.9,
    reviewsCount: 180,
    photo: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&w=400&q=80',
    bio: 'Dr. Rebecca Vance provides expert gynecological and obstetric services to women of all ages. She is passionate about reproductive health, maternal care, prenatal planning, minimally invasive surgery, and menopause health management.',
    education: [
      'Residency in Obstetrics & Gynecology - Northwestern Memorial Hospital',
      'Doctor of Medicine (MD) - University of Chicago Pritzker School of Medicine'
    ],
    experienceDetails: [
      'Medical Director - Vance Women\'s Wellness Center (2018 - Present)',
      'Attending Obstetrician & Gynecologist - Northwestern Memorial Hospital (2012 - 2018)'
    ],
    languages: ['English', 'French'],
    awards: [
      'Distinguished Ob-Gyn Professional Excellence Award (2023)',
      'Top Women\'s Health Advocate (2021)'
    ],
    slots: {
      'Monday': ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
      'Tuesday': ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM'],
      'Thursday': ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM']
    },
    reviews: [
      {
        id: 'rev-7-1',
        patientName: 'Jessica Taylor',
        rating: 5,
        date: '2026-06-30',
        comment: 'Dr. Vance has been my gynecologist for 6 years and saw me through my two pregnancies. She is compassionate, professional, and treats you like family.'
      }
    ]
  }
];
