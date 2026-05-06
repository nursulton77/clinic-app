import { useState, useEffect } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { mockPayments } from '../../mock/payments';
import { mockPatients } from '../../mock/patients';
import type { Payment } from '../../types';
import { delay } from '../../services/api';

export function PaymentList() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({ patient_id: '', amount: 0, date: '', method: 'cash', status: 'paid' });

  useEffect(() => {
    const fetchPayments = async () => {
      setIsLoading(true);
      await delay(800);
      setPayments(mockPayments);
      setIsLoading(false);
    };
    fetchPayments();
  }, []);

  const getPatientName = (id: string) => mockPatients.find(p => p.id === id)?.full_name || 'Noma\'lum Bemor';

  const filteredPayments = payments.filter(p => {
    const term = search.toLowerCase();
    const patName = getPatientName(p.patient_id).toLowerCase();
    return patName.includes(term) || p.date.includes(term) || p.method.includes(term);
  });

  const handleDelete = (id: string) => {
    if (window.confirm("Rostdan ham ushbu to'lovni o'chirmoqchimisiz?")) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: Payment = {
      id: `pay${Date.now()}`,
      patient_id: newPayment.patient_id || 'p1',
      amount: newPayment.amount,
      date: newPayment.date || new Date().toISOString().split('T')[0],
      method: newPayment.method as any,
      status: newPayment.status as any,
    };
    setPayments([newEntry, ...payments]);
    setIsAddModalOpen(false);
    setNewPayment({ patient_id: '', amount: 0, date: '', method: 'cash', status: 'paid' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">To'lovlar</h1>
          <p className="text-muted-foreground mt-1">Bemorlarning to'lovlari va moliyaviy hisobotlarni boshqarish.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> To'lov qo'shish
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Bemor yoki Sana bo'yicha izlash..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-10 text-center text-muted-foreground">To'lovlar yuklanmoqda...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sana</TableHead>
                  <TableHead>Bemor</TableHead>
                  <TableHead>Summa</TableHead>
                  <TableHead>To'lov turi</TableHead>
                  <TableHead>Holati</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell className="font-medium">{getPatientName(payment.patient_id)}</TableCell>
                      <TableCell>{payment.amount.toLocaleString('uz-UZ')} so'm</TableCell>
                      <TableCell className="capitalize">{payment.method === 'cash' ? 'Naqd' : payment.method === 'card' ? 'Karta' : 'O\'tkazma'}</TableCell>
                      <TableCell>
                        <Badge variant={payment.status === 'paid' ? 'success' : 'warning'}>
                          {payment.status === 'paid' ? 'To\'langan' : 'Kutilmoqda'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(payment.id)} title="O'chirish" className="hover:text-destructive">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      To'lovlar topilmadi.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Yangi to'lov qo'shish">
        <form className="space-y-4 pt-2" onSubmit={handleAdd}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Bemor</label>
            <select 
              className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
              value={newPayment.patient_id} 
              onChange={e => setNewPayment({...newPayment, patient_id: e.target.value})}
              required
            >
              <option value="">Bemorni tanlang...</option>
              {mockPatients.map(p => <option key={p.id} value={p.id}>{p.full_name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Summa (so'm)</label>
              <Input type="number" required min="0" placeholder="150000" value={newPayment.amount} onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Sana</label>
              <Input type="date" required value={newPayment.date} onChange={e => setNewPayment({...newPayment, date: e.target.value})} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">To'lov usuli</label>
              <select 
                className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
                value={newPayment.method} 
                onChange={e => setNewPayment({...newPayment, method: e.target.value})}
                required
              >
                <option value="cash">Naqd pul</option>
                <option value="card">Plastik karta</option>
                <option value="transfer">Pul o'tkazma</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Holati</label>
              <select 
                className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
                value={newPayment.status} 
                onChange={e => setNewPayment({...newPayment, status: e.target.value})}
                required
              >
                <option value="paid">To'langan</option>
                <option value="pending">Kutilmoqda</option>
              </select>
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setIsAddModalOpen(false)}>Bekor qilish</Button>
            <Button type="submit">Saqlash</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
