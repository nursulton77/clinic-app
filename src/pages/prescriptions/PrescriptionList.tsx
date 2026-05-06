import { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { mockPrescriptions } from '../../mock/prescriptions';
import { mockDoctors } from '../../mock/doctors';
import { mockPatients } from '../../mock/patients';
import type { Prescription } from '../../types';
import { delay } from '../../services/api';

export function PrescriptionList() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPrescriptions = async () => {
      setIsLoading(true);
      await delay(800);
      setPrescriptions(mockPrescriptions);
      setIsLoading(false);
    };
    fetchPrescriptions();
  }, []);

  const getDoctorName = (id: string) => mockDoctors.find(d => d.id === id)?.full_name || 'Unknown Doctor';
  const getPatientName = (id: string) => mockPatients.find(p => p.id === id)?.full_name || 'Unknown Patient';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Retseptlar</h1>
          <p className="text-muted-foreground mt-1">Bemorlar retseptlari va tashxislarini boshqarish.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" /> Yangi retsept
        </Button>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Tashxis bo'yicha izlash..."
              className="pl-8"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="py-10 text-center text-muted-foreground">Retseptlar yuklanmoqda...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sana</TableHead>
                  <TableHead>Bemor</TableHead>
                  <TableHead>Shifokor</TableHead>
                  <TableHead>Tashxis</TableHead>
                  <TableHead>Dorilar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prescriptions.length > 0 ? (
                  prescriptions.map((prescription) => (
                    <TableRow key={prescription.id}>
                      <TableCell className="font-medium">{prescription.date}</TableCell>
                      <TableCell>{getPatientName(prescription.patient_id)}</TableCell>
                      <TableCell>{getDoctorName(prescription.doctor_id)}</TableCell>
                      <TableCell>{prescription.diagnosis}</TableCell>
                      <TableCell>
                        <div className="text-xs text-muted-foreground">
                          {prescription.medicines.map(m => `${m.name} (${m.dosage})`).join(', ')}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      Retseptlar topilmadi.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
