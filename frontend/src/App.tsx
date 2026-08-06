import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import FooterMenu from './components/FooterMenu';
import StudentFlow from './pages/StudentFlow';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<StudentFlow />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <FooterMenu />
    </div>
  );
}

export default App;
