import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LofiProvider } from './context/LofiContext';
import { Navbar } from './components/Navbar';
import { LofiPlayer } from './components/LofiPlayer';
import { HomePage } from './pages/HomePage';
import { CoursePage } from './pages/CoursePage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <LofiProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-shrimp-bg text-shrimp-ink transition-colors duration-200">
            <Navbar />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/course/:slug" element={<CoursePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <LofiPlayer />
          </div>
        </BrowserRouter>
      </LofiProvider>
    </AppProvider>
  );
};

export default App;
