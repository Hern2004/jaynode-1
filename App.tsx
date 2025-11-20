
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';
import { ReportDetails } from './pages/ReportDetails';
import { CreatorDashboard } from './pages/CreatorDashboard';
import { Profile } from './pages/Profile';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen font-sans text-gray-900 bg-primary-50/30 selection:bg-primary-200 selection:text-primary-900">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report/:id" element={<ReportDetails />} />
            <Route path="/dashboard" element={<CreatorDashboard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
          
          <ToastContainer />
          
          {/* Simple Footer */}
          <footer className="py-10 text-center border-t border-gray-100 bg-white/40 backdrop-blur-sm">
            <p className="text-gray-400 text-xs font-medium tracking-wide">© 2025 PinkPaper. Built for Web3 Research.</p>
          </footer>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
