import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { Navigate, Route, Routes } from 'react-router-dom';
import DashboardShell from './components/layout/DashboardShell';
import ProtectedRoute from './components/layout/ProtectedRoute';
import AdminDashboard from './views/admin/AdminDashboard';
import RaiseRequest from './views/owner/RaiseRequest';
import RequestsRaised from './views/owner/RequestsRaised';
import Summary from './views/owner/Summary';
import WorkerUpdates from './views/owner/WorkerUpdates';
import Login from './views/public/Login';
import ActiveWork from './views/worker/ActiveWork';
import Earnings from './views/worker/Earnings';
import RequestsCame from './views/worker/RequestsCame';

function App() {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    if (!alert) return undefined;
    const timer = window.setTimeout(() => setAlert(null), 5000);
    return () => window.clearTimeout(timer);
  }, [alert]);

  const showAlert = (type, message) => {
    setAlert({ type, message });
  };

  return (
    <div className="app-shell">
      {alert && (
        <div className={`alert-banner ${alert.type}`}>
          {alert.type === 'success' ? <CheckCircle size={20} /> : alert.type === 'error' ? <XCircle size={20} /> : <AlertCircle size={20} />}
          <span>{alert.message}</span>
        </div>
      )}

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login showAlert={showAlert} />} />
        <Route path="/register/:role" element={<Navigate to="/login" replace />} />

        <Route element={<ProtectedRoute role="admin" />}>
          <Route element={<DashboardShell />}>
            <Route path="/admin" element={<AdminDashboard showAlert={showAlert} />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="owner" />}>
          <Route element={<DashboardShell />}>
            <Route path="/raise-request" element={<RaiseRequest showAlert={showAlert} />} />
            <Route path="/requests-raised" element={<RequestsRaised showAlert={showAlert} />} />
            <Route path="/worker-updates" element={<WorkerUpdates showAlert={showAlert} />} />
            <Route path="/summary" element={<Summary />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute role="worker" />}>
          <Route element={<DashboardShell />}>
            <Route path="/requests-came" element={<RequestsCame showAlert={showAlert} />} />
            <Route path="/active-work" element={<ActiveWork showAlert={showAlert} />} />
            <Route path="/earnings" element={<Earnings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
