import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import StudentLogin from './pages/StudentLogin';
import LibrarianLogin from './pages/LibrarianLogin';
import StudentDashboard from './pages/StudentDashboard';
import QRScanner from './pages/QRScanner';
import LibrarianDashboard from './pages/LibrarianDashboard';

function App() {
  return (
    <div className="app-container font-sans text-[var(--text-color)]">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/librarian-login" element={<LibrarianLogin />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/qr-scanner" element={<QRScanner />} />
        <Route path="/librarian-dashboard" element={<LibrarianDashboard />} />
      </Routes>
    </div>
  );
}

export default App;
