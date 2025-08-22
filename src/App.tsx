import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import ICOLaunch from './pages/ICOLaunch';
import StakingDashboard from './pages/StakingDashboard';
import ICODetails from './pages/ICODetails';
import { ICOProvider } from './context/ICOContext';
import { StakingProvider } from './context/StakingContext';

function App() {
  return (
    <ICOProvider>
      <StakingProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/launch" element={<ICOLaunch />} />
                <Route path="/staking" element={<StakingDashboard />} />
                <Route path="/ico/:id" element={<ICODetails />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </StakingProvider>
    </ICOProvider>
  );
}

export default App;