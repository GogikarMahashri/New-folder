import { PlaceHolderImages } from '@/lib/placeholder-images';

const patientAvatar = PlaceHolderImages.find(p => p.id === 'patient-avatar-1');

export type Prescription = {
  medication: string;
  dosage: string;
  frequency: string;
  color: 'morning' | 'afternoon' | 'night';
};

export type Patient = {
  id: string;
  name: string;
  age: number;
  avatarUrl: string;
  dataAiHint: string;
  medicalHistory: {
    condition: string;
    diagnosed: string;
  }[];
  prescriptions: Prescription[];
};

export const patientData: Patient = {
  id: 'p001',
  name: 'John Doe',
  age: 72,
  avatarUrl: patientAvatar?.imageUrl || '',
  dataAiHint: patientAvatar?.imageHint || '',
  medicalHistory: [
    { condition: 'Hypertension', diagnosed: '2010' },
    { condition: 'Type 2 Diabetes', diagnosed: '2015' },
    { condition: 'Arthritis', diagnosed: '2018' },
  ],
  prescriptions: [
    { medication: 'Lisinopril', dosage: '10mg', frequency: 'Once a day', color: 'morning' },
    { medication: 'Metformin', dosage: '500mg', frequency: 'Twice a day', color: 'afternoon' },
    { medication: 'Atorvastatin', dosage: '20mg', frequency: 'Once a day', color: 'night' },
  ],
};

export const doctorDashboardData = {
    totalPatients: 124,
    appointmentsToday: 8,
    recentAlerts: 3,
    patients: [
        { name: 'Jane Smith', lastVisit: '2024-05-10', nextSchedule: '2024-06-15', status: 'Stable' },
        { name: 'Robert Brown', lastVisit: '2024-05-12', nextSchedule: '2024-06-20', status: 'Monitoring' },
        { name: 'Emily White', lastVisit: '2024-05-20', nextSchedule: '2024-07-01', status: 'Stable' },
        { name: 'Michael Green', lastVisit: '2024-05-21', nextSchedule: '2024-06-25', status: 'Checkup Due' },
    ]
};

export const medicationSchedule = [
    { time: 'Morning', icon: 'Sunrise', meds: [
        { name: 'Lisinopril', dosage: '10mg', taken: true },
        { name: 'Vitamin D', dosage: '1000 IU', taken: false },
    ]},
    { time: 'Afternoon', icon: 'Sun', meds: [
        { name: 'Metformin', dosage: '500mg', taken: false },
    ]},
    { time: 'Night', icon: 'Moon', meds: [
        { name: 'Atorvastatin', dosage: '20mg', taken: false },
        { name: 'Aspirin', dosage: '81mg', taken: false },
    ]},
]
