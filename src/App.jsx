import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import EmployeesPage from './pages/EmployeesPage';
import ProjectsPage from './pages/ProjectsPage';
import AttendancePage from './pages/AttendancePage';
import ReviewsPage from './pages/ReviewsPage';

// Layout
import MainLayout from './layouts/MainLayout';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  return <MainLayout>{children}</MainLayout>;
};

const DashboardRouter = () => {
  const { currentUser } = useAuth();
  
  if (!currentUser) return <Navigate to="/login" replace />;

  if (currentUser.role === 'Admin') return <Navigate to="/admin" replace />;
  if (currentUser.role === 'Manager') return <Navigate to="/manager" replace />;
  if (currentUser.role === 'Employee') return <Navigate to="/employee" replace />;

  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<DashboardRouter />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['Admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/employees" element={<ProtectedRoute allowedRoles={['Admin']}><EmployeesPage /></ProtectedRoute>} />
            <Route path="/admin/projects" element={<ProtectedRoute allowedRoles={['Admin']}><ProjectsPage /></ProtectedRoute>} />
            <Route path="/admin/attendance" element={<ProtectedRoute allowedRoles={['Admin']}><AttendancePage /></ProtectedRoute>} />
            <Route path="/admin/reviews" element={<ProtectedRoute allowedRoles={['Admin']}><ReviewsPage /></ProtectedRoute>} />

            {/* Manager Routes */}
            <Route path="/manager" element={<ProtectedRoute allowedRoles={['Manager']}><ManagerDashboard /></ProtectedRoute>} />
            <Route path="/manager/team" element={<ProtectedRoute allowedRoles={['Manager']}><EmployeesPage /></ProtectedRoute>} />
            <Route path="/manager/projects" element={<ProtectedRoute allowedRoles={['Manager']}><ProjectsPage /></ProtectedRoute>} />
            <Route path="/manager/attendance" element={<ProtectedRoute allowedRoles={['Manager']}><AttendancePage /></ProtectedRoute>} />
            <Route path="/manager/reviews" element={<ProtectedRoute allowedRoles={['Manager']}><ReviewsPage /></ProtectedRoute>} />

            {/* Employee Routes */}
            <Route path="/employee" element={<ProtectedRoute allowedRoles={['Employee']}><EmployeeDashboard /></ProtectedRoute>} />
            <Route path="/employee/projects" element={<ProtectedRoute allowedRoles={['Employee']}><ProjectsPage /></ProtectedRoute>} />
            <Route path="/employee/attendance" element={<ProtectedRoute allowedRoles={['Employee']}><AttendancePage /></ProtectedRoute>} />
            <Route path="/employee/reviews" element={<ProtectedRoute allowedRoles={['Employee']}><ReviewsPage /></ProtectedRoute>} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
