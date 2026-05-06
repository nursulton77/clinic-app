import { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { PatientsService, PatientDTO } from '../../services/patients.service';

export function PatientList() {
  const [patients, setPatients] = useState<PatientDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ userId: '', birth_date: '', gender: 'MALE', address: '' });

  const fetchPatients = async () => {
    setIsLoading(true);
    try {
      const data = await PatientsService.getAll();
      setPatients(data);
    } catch (error) {
      console.error('Failed to fetch patients', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(p => {
    const term = search.toLowerCase();
    const fullName = p.user?.full_name?.toLowerCase() || '';
    const phone = p.user?.phone || '';
    return fullName.includes(term) || phone.includes(term) || p.address.toLowerCase().includes(term);
  });

  const handleDelete = async (id: string) => {
    if (window.confirm("Rostdan ham ushbu bemorni o'chirmoqchimisiz?")) {
      try {
        await PatientsService.delete(id);
        setPatients(patients.filter(p => p.id !== id));
      } catch (error) {
        console.error('Failed to delete patient', error);
        alert('O\'chirishda xatolik yuz berdi.');
      }
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await PatientsService.create({
        userId: newPatient.userId,
        birth_date: newPatient.birth_date,
        gender: newPatient.gender as any,
        address: newPatient.address,
      });
      setIsAddModalOpen(false);
      setNewPatient({ userId: '', birth_date: '', gender: 'MALE', address: '' });
      fetchPatients();
    } catch (error) {
      console.error('Failed to create patient', error);
      alert('Qo\'shishda xatolik yuz berdi. userId to\'g\'ri kiritilganini tekshiring.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bemorlar</h1>
          <p className="text-muted-foreground mt-1">Bemorlar ro'yxati va ularning ma'lumotlari.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> Bemor qo'shish
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Ism, Telefon yoki Manzil bo'yicha izlash..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-10 text-center text-muted-foreground">Bemorlar yuklanmoqda...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>F.I.SH</TableHead>
                  <TableHead>Jinsi</TableHead>
                  <TableHead>Tug'ilgan sana</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-medium">{patient.user?.full_name || 'Noma\'lum Bemor'}</TableCell>
                      <TableCell>{patient.gender === 'MALE' ? 'Erkak' : patient.gender === 'FEMALE' ? 'Ayol' : 'Boshqa'}</TableCell>
                      <TableCell>{patient.birth_date}</TableCell>
                      <TableCell>{patient.user?.phone || '-'}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" title="Batafsil">
                          <Eye className="w-4 h-4 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => patient.id && handleDelete(patient.id)} title="O'chirish" className="hover:text-destructive">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Bemorlar topilmadi.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Yangi bemor qo'shish">
        <form onSubmit={handleAdd} className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">User ID (Tizimdan)</label>
            <Input required placeholder="uuid..." value={newPatient.userId} onChange={e => setNewPatient({...newPatient, userId: e.target.value})} />
            <p className="text-xs text-muted-foreground">Avval `Register` sahifasidan oddiy bemor akkounti yaratilishi kerak.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Tug'ilgan sana</label>
              <Input type="date" value={newPatient.birth_date} onChange={e => setNewPatient({...newPatient, birth_date: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Jinsi</label>
              <select 
                className="flex h-11 w-full rounded-xl border-2 border-input/60 bg-white/50 px-4 py-2 text-sm text-foreground shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary"
                value={newPatient.gender} 
                onChange={e => setNewPatient({...newPatient, gender: e.target.value as any})}
                required
              >
                <option value="MALE">Erkak</option>
                <option value="FEMALE">Ayol</option>
                <option value="OTHER">Boshqa</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Manzil</label>
            <Input type="text" placeholder="Toshkent sh., Yunusobod t." value={newPatient.address} onChange={e => setNewPatient({...newPatient, address: e.target.value})} required />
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
