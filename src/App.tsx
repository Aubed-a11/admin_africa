import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages principales
import AdminHome from "./pages/AdminHome";
import AdminLogin from "./pages/AdminLogin";

// Pages Ajouter
import AddDomaines from "./pages/AddDomaines";
import AddFormations from "./pages/AddFormations";
import AddMembers from "./pages/AddMembers";
import AddProject from "./pages/AddProject";

// Pages Listes
import DomainesList from "./pages/DomainesList";
import FormationsList from "./pages/FormationsList";
import MembersList from "./pages/MembersList";
import ProjectsList from "./pages/ProjectsList";

// Pages Edition
import EditDomaine from "./pages/EditDomaine";
import EditFormation from "./pages/EditFormation";
import EditMember from "./pages/EditMember";
import EditProject from "./pages/EditProject";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<AdminLogin />} />

        {/* Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminHome />
            </ProtectedRoute>
          }
        />

        {/* Ajouter */}
        <Route
          path="/admin/add-project"
          element={
            <ProtectedRoute>
              <AddProject />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-members"
          element={
            <ProtectedRoute>
              <AddMembers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-formations"
          element={
            <ProtectedRoute>
              <AddFormations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-domaines"
          element={
            <ProtectedRoute>
              <AddDomaines />
            </ProtectedRoute>
          }
        />

        {/* Listes */}
        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <ProjectsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/members"
          element={
            <ProtectedRoute>
              <MembersList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/formations"
          element={
            <ProtectedRoute>
              <FormationsList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/domaines"
          element={
            <ProtectedRoute>
              <DomainesList />
            </ProtectedRoute>
          }
        />

        {/* Edition */}
        <Route
          path="/admin/edit-project/:id"
          element={
            <ProtectedRoute>
              <EditProject />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/edit-member/:id"
          element={
            <ProtectedRoute>
              <EditMember />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/edit-formation/:id"
          element={
            <ProtectedRoute>
              <EditFormation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/edit-domaine/:id"
          element={
            <ProtectedRoute>
              <EditDomaine />
            </ProtectedRoute>
          }
        />

        {/* Route par défaut */}
        <Route path="*" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;