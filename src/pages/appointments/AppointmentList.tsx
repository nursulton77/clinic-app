import { useState, useEffect } from 'react';
import { Plus, Search, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { AppointmentsService, AppointmentDTO } from '../../services/appointments.service';
import { DoctorsService, DoctorDTO } from '../../services/doctors.service';
import { PatientsService, PatientDTO } from '../../services/patients.service';

export function AppointmentList() {
  const [appointments, setAppointments] = useState<AppointmentDTO[]>([]);
  const [doctors, setDoctors] = useState<DoctorDTO[]>([]);
  const [patients, setPatients] = useState<PatientDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newAppointment, setNewAppointment] = useState({ appointment_date: '', appointment_time: '', patientId: '', doctorId: '', reason: '' });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [appData, docData, patData] = await Promise.all([
        AppointmentsService.getAll().catch(() => []), // Fallback to empty if admin getAll not available
        DoctorsService.getAll().catch(() => []),
        PatientsService.getAll().catch(() => [])
      ]);
      setAppointments(appData);
      setDoctors(docData);
      setPatients(patData);
    } catch (error) {
      console.error('Failed to fetch data', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getDoctorName = (id: string) => doctors.find(d => d.id === id)?.user?.full_name || 'Shifokor';
  const getPatientName = (id: string) => patients.find(p => p.id === id)?.user?.full_name || 'Bemor';

  const filteredAppointments = appointments.filter(a => {
    const term = search.toLowerCase();
    const docName = getDoctorName(a.doctorId).toLowerCase();
    const patName = getPatientName(a.patientId).toLowerCase();
    return a.appointment_date.includes(term) || docName.includes(term) || patName.includes(term);
  });

  const handleUpdateStatus = async (id: string, status: 'CONFIRMED' | 'CANCELLED') => {
    try {
      await AppointmentsService.updateStatus(id, status);
      setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
    } catch (error) {
      console.error('Failed to update status', error);
      alert('Holatni o\'zgartirishda xatolik yuz berdi.');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await AppointmentsService.create({
        patientId: newAppointment.patientId,
        doctorId: newAppointment.doctorId,
        appointment_date: newAppointment.appointment_date,
        appointment_time: newAppointment.appointment_time,
        reason: newAppointment.reason,
      });
      setIsAddModalOpen(false);
      setNewAppointment({ appointment_date: '', appointment_time: '', patientId: '', doctorId: '', reason: '' });
      fetchData();
    } catch (error) {
      console.error('Failed to create appointment', error);
      alert('Qo\'shishda xatolik yuz berdi.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Qabullar</h1>
          <p className="text-muted-foreground mt-1">Klinikadagi barcha qabullarni boshqarish.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> Yangi qabul
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Sana, Bemor yoki Shifokor nomi bo'yicha izlash..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-10 text-center text-muted-foreground">Qabullar yuklanmoqda...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sana va Vaqt</TableHead>
                  <TableHead>Bemor</TableHead>
                  <TableHead>Shifokor</TableHead>
                  <TableHead>Holati</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell className="font-medium">
                        {appointment.appointment_date} <span className="text-muted-foreground ml-2">{appointment.appointment_time}</span>
                      </TableCell>
                      <TableCell>{getPatientName(appointment.patientId)}</TableCell>
                      <TableCell>{getDoctorName(appointment.doctorId)}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={
                            appointment.status === 'CONFIRMED' || appointment.status === 'COMPLETED' ? 'success' : 
                            appointment.status === 'PENDING' ? 'warning' : 'destructive'
                          }
                        >
                          {appointment.status === 'CONFIRMED' ? 'Tasdiqlangan' : 
                           appointment.status === 'COMPLETED' ? 'Yakunlangan' : 
                           appointment.status === 'PENDING' ? 'Kutilmoqda' : 'Bekor qilingan'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right space-x-1">
                        {appointment.status === 'PENDING' && (
                          <Button variant="ghost" size="icon" onClick={() => appointment.id && handleUpdateStatus(appointment.id, 'CONFIRMED')} title="Tasdiqlash" className="hover:text-success text-muted-foreground">
                            <CheckCircle className="w-5 h-5" />
                          </Button>
                        )}
                        {appointment.status !== 'CANCELLED' && appointment.status !== 'COMPLETED' && (
                          <Button variant="ghost" size="icon" onClick={() => appointment.id && handleUpdateStatus(appointment.id, 'CANCELLED')} title="Bekor qilish" className="hover:text-destructive text-muted-foreground">
                            <XCircle className="w-5 h-5" />
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Qabullar topilmadi.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Yangi qabul qo'shish">
        <form onSubmit={handleAdd} className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Sana</label>
              <Input type="date" value={newAppointment.appointment_date} onChange={e => setNewAppointment({...newAppointment, appointment_date: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Vaqt</label>
              <Input type="time" value={newAppointment.appointment_time} onChange={e => setNewAppointment({...newAppointment, appointment_time: e.target.value})} required />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Bemor</label>
            <select 
              className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
              value={newAppointment.patientId} 
              onChange={e => setNewAppointment({...newAppointment, patientId: e.target.value})}
              required
            >
              <option value="">Bemorni tanlang...</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.user?.full_name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Shifokor</label>
            <select 
              className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
              value={newAppointment.doctorId} 
              onChange={e => setNewAppointment({...newAppointment, doctorId: e.target.value})}
              required
            >
              <option value="">Shifokorni tanlang...</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.user?.full_name} ({d.specialization})</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Sabab (Shikoyat)</label>
            <Input type="text" placeholder="Bosh og'rig'i, holsizlik..." value={newAppointment.reason} onChange={e => setNewAppointment({...newAppointment, reason: e.target.value})} required />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>Bekor qilish</Button>
            <Button type="submit">Saqlash</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
