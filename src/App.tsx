import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthLayout } from './components/layout/AuthLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { DashboardOverview } from './pages/dashboard/DashboardOverview';
import { DoctorList } from './pages/doctors/DoctorList';
import { PatientList } from './pages/patients/PatientList';
import { AppointmentList } from './pages/appointments/AppointmentList';
import { PrescriptionList } from './pages/prescriptions/PrescriptionList';
import { PaymentList } from './pages/payments/PaymentList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="doctors" element={<DoctorList />} />
          <Route path="patients" element={<PatientList />} />
          <Route path="appointments" element={<AppointmentList />} />
          <Route path="prescriptions" element={<PrescriptionList />} />
          <Route path="payments" element={<PaymentList />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;