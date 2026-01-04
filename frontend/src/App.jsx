import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

/* ================= AUTH ================= */
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

/* ================= ADMIN ================= */
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminRoles from "./pages/admin/Roles";
import AdminSpecialites from "./pages/admin/Specialites";


/* ================= MEDECIN ================= */
import MedecinLayout from "./layouts/MedecinLayout";
import MedecinDashboard from "./pages/medecin/MedecinDashboard";
import MedecinConsultationList from "./pages/medecin/consultations/ConsultationList";
import CreateConsultation from "./pages/medecin/consultations/CreateConsultation";
import ConsultationDetails from "./pages/medecin/consultations/ConsultationDetails";
import ConsultationEdit from "./pages/medecin/consultations/ConsultationEdit";
import MedecinFactureList from "./pages/medecin/factures/FactureList";
import CreateFacture from "./pages/medecin/factures/CreateFacture";
import AppointmentList from "./pages/medecin/appointments/AppointmentList";




/* ================= SECRETAIRE ================= */
import SecretaireLayout from "./layouts/SecretaireLayout";
import SecretaireDashboard from "./pages/secretaire/SecretaireDashboard";
import PatientList from "./pages/secretaire/patients/PatientList";
import CreatePatient from "./pages/secretaire/patients/CreatePatient";
import EditPatient from "./pages/secretaire/patients/EditPatient";
import CreateAppointment from "./pages/secretaire/appointments/CreateAppointment";
import SecretaireConsultationList from "./pages/secretaire/consultations/ConsultationList";
import SecretaireFactureList from "./pages/secretaire/factures/FactureList";

/* ================= PATIENT ================= */
import PatientLayout from "./layouts/PatientLayout";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientConsultations from "./pages/patient/PatientConsultations";
import PatientFactures from "./pages/patient/PatientFactures";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ================= AUTH ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ================= */}
       <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
  <Route path="/admin" element={<AdminLayout />}>
    <Route index element={<AdminDashboard />} />
    <Route path="users" element={<AdminUsers />} />
    <Route path="roles" element={<AdminRoles />} />
    <Route path="specialites" element={<AdminSpecialites />} />
  </Route>
</Route>

  

        {/* ================= MEDECIN ================= */}
        <Route element={<ProtectedRoute allowedRoles={["medecin"]} />}>
          <Route path="/medecin" element={<MedecinLayout />}>
            <Route index element={<MedecinDashboard />} />
            <Route path="appointments" element={<AppointmentList />} />
            <Route path="consultations" element={<MedecinConsultationList />} />
            <Route path="consultations/create" element={<CreateConsultation />} />
            <Route path="consultations/:id" element={<ConsultationDetails />} />
            <Route path="consultations/:id/edit" element={<ConsultationEdit />} />
            <Route path="factures" element={<MedecinFactureList />} />
            <Route path="factures/create" element={<CreateFacture />} />
          </Route>
        </Route>

        {/* ================= SECRETAIRE ================= */}
       <Route element={<ProtectedRoute allowedRoles={["secretaire"]} />}>
  <Route path="/secretaire" element={<SecretaireLayout />}>
    <Route index element={<SecretaireDashboard />} />

    <Route path="patients" element={<PatientList />} />
    <Route path="patients/create" element={<CreatePatient />} />
    <Route path="patients/edit/:id" element={<EditPatient />} />

    <Route path="appointments" element={<CreateAppointment />} />
    <Route path="consultations" element={<SecretaireConsultationList />} />
    <Route path="factures" element={<SecretaireFactureList />} />
  </Route>
</Route>

        {/* ================= PATIENT ================= */}
        <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
          <Route path="/patient" element={<PatientLayout />}>
            <Route index element={<PatientDashboard />} />
            <Route path="appointments" element={<PatientAppointments />} />
            <Route path="consultations" element={<PatientConsultations />} />
            <Route path="factures" element={<PatientFactures />} />
          </Route>
        </Route>

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
