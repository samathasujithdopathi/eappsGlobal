/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Toaster } from './components/ui/sonner';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import CustomerDashboard from './pages/CustomerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import AdminDashboard from './pages/AdminDashboard';

const DashboardRouter = () => {
  const { userData, loading } = useAuth();

  if (loading) return null;

  if (!userData) return <Navigate to="/login" replace />;

  switch (userData.role) {
    case 'customer':
      return <Navigate to="/customer" replace />;
    case 'employee':
      return <Navigate to="/employee" replace />;
    case 'manager':
      return <Navigate to="/manager" replace />;
    case 'admin':
      return <Navigate to="/admin" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardRouter />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['customer', 'admin']} />}>
            <Route path="/customer" element={<CustomerDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['employee', 'manager', 'admin']} />}>
            <Route path="/employee" element={<EmployeeDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['manager', 'admin']} />}>
            <Route path="/manager" element={<ManagerDashboard />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
        </Routes>
      </Router>
      <Toaster theme="dark" />
    </AuthProvider>
  );
}
