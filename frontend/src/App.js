import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './LoginPage';
import LandingPage from './LandingPage';
import DashboardPage from './DashboardPage';
import Generation from './Generation';
import Storage from './Storage';
import Consumption from './Consumption';
import Grid from './Grid';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />}>
          <Route index element={<Navigate to="generation" replace />} />
          <Route path="generation" element={<Generation />} />
          <Route path="storage" element={<Storage />} />
          <Route path="consumption" element={<Consumption />} />
          <Route path="grid" element={<Grid />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;