import { useState, useEffect } from 'react';
import { Plus, Search, Trash2, Edit2 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Modal } from '../../components/ui/Modal';
import { DoctorsService, DoctorDTO } from '../../services/doctors.service';

export function DoctorList() {
  const [doctors, setDoctors] = useState<DoctorDTO[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDoctor, setNewDoctor] = useState({ userId: '', specialization: '', experience_years: 0, consultation_price: 100000 });

  const fetchDoctors = async () => {
    setIsLoading(true);
    try {
      const data = await DoctorsService.getAll();
      setDoctors(data);
    } catch (error) {
      console.error('Failed to fetch doctors', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter(d => {
    const term = search.toLowerCase();
    const docName = d.user?.full_name?.toLowerCase() || '';
    return docName.includes(term) || d.specialization.toLowerCase().includes(term);
  });

  const handleDelete = async (id: string) => {
    if (window.confirm("Rostdan ham ushbu shifokorni o'chirmoqchimisiz?")) {
      try {
        await DoctorsService.delete(id);
        setDoctors(doctors.filter(d => d.id !== id));
      } catch (error) {
        console.error('Failed to delete doctor', error);
        alert('O\'chirishda xatolik yuz berdi.');
      }
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await DoctorsService.create(newDoctor);
      setIsAddModalOpen(false);
      setNewDoctor({ userId: '', specialization: '', experience_years: 0, consultation_price: 100000 });
      fetchDoctors(); // Refresh the list
    } catch (error) {
      console.error('Failed to create doctor', error);
      alert('Qo\'shishda xatolik yuz berdi. Iltimos userId to\'g\'ri ekanligini tekshiring.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shifokorlar</h1>
          <p className="text-muted-foreground mt-1">Klinika shifokorlari va ularning ma'lumotlarini boshqarish.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" /> Shifokor qo'shish
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Shifokor yoki Mutaxassislik bo'yicha izlash..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-10 text-center text-muted-foreground">Shifokorlar yuklanmoqda...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shifokor</TableHead>
                  <TableHead>Mutaxassislik</TableHead>
                  <TableHead>Tajriba</TableHead>
                  <TableHead>Aloqa</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDoctors.length > 0 ? (
                  filteredDoctors.map((doctor) => (
                    <TableRow key={doctor.id}>
                      <TableCell className="font-medium flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center text-primary-foreground font-bold shadow-md">
                          {doctor.user?.full_name?.charAt(0) || 'D'}
                        </div>
                        {doctor.user?.full_name || 'Noma\'lum shifokor'}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {doctor.specialization}
                        </span>
                      </TableCell>
                      <TableCell>{doctor.experience_years} yil</TableCell>
                      <TableCell>{doctor.user?.phone || '-'}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => doctor.id && handleDelete(doctor.id)} title="O'chirish" className="hover:text-destructive">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Shifokorlar topilmadi.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Yangi shifokor qo'shish">
        <form className="space-y-4 pt-2" onSubmit={handleAdd}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">User ID (Tizimdan)</label>
            <Input required placeholder="uuid..." value={newDoctor.userId} onChange={e => setNewDoctor({...newDoctor, userId: e.target.value})} />
            <p className="text-xs text-muted-foreground">Admin panelidan oldin user yaratiladi, keyin uning ID si bu yerga kiritiladi.</p>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">Mutaxassisligi</label>
            <Input required placeholder="Kardiolog" value={newDoctor.specialization} onChange={e => setNewDoctor({...newDoctor, specialization: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Tajribasi (yil)</label>
              <Input type="number" required min="0" placeholder="5" value={newDoctor.experience_years} onChange={e => setNewDoctor({...newDoctor, experience_years: Number(e.target.value)})} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">Konsultatsiya narxi</label>
              <Input type="number" required min="0" placeholder="150000" value={newDoctor.consultation_price} onChange={e => setNewDoctor({...newDoctor, consultation_price: Number(e.target.value)})} />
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
