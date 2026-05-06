import type { Prescription } from '../types';

export const mockPrescriptions: Prescription[] = [
  {
    id: 'pr1',
    appointment_id: 'a1',
    patient_id: 'p1',
    doctor_id: 'd1',
    diagnosis: 'Arterial gipertenziya (Qon bosimi oshishi)',
    medicines: [
      { name: 'Enap', dosage: '10mg', duration: '30 kun' },
      { name: 'Amlodipin', dosage: '5mg', duration: '30 kun' }
    ],
    date: new Date().toISOString().split('T')[0],
  },
  {
    id: 'pr2',
    appointment_id: 'a3',
    patient_id: 'p3',
    doctor_id: 'd3',
    diagnosis: 'O\'tkir respirator virusli infeksiya (Shamollash)',
    medicines: [
      { name: 'Paratsetamol', dosage: '500mg', duration: '5 kun' },
      { name: 'Vitamin C', dosage: '1000mg', duration: '10 kun' }
    ],
    date: new Date().toISOString().split('T')[0],
  }
];
