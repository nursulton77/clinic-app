import type { Payment } from '../types';

export const mockPayments: Payment[] = [
  { id: 'pay1', patient_id: 'p1', amount: 150000, date: new Date().toISOString().split('T')[0], status: 'paid', method: 'card' },
  { id: 'pay2', patient_id: 'p2', amount: 80000, date: new Date().toISOString().split('T')[0], status: 'pending', method: 'cash' },
  { id: 'pay3', patient_id: 'p3', amount: 200000, date: new Date().toISOString().split('T')[0], status: 'paid', method: 'transfer' },
  { id: 'pay4', patient_id: 'p4', amount: 120000, date: new Date(Date.now() - 86400000).toISOString().split('T')[0], status: 'paid', method: 'card' },
  { id: 'pay5', patient_id: 'p5', amount: 250000, date: new Date().toISOString().split('T')[0], status: 'pending', method: 'card' },
];
