import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadInterface } from './components/UploadInterface';
import { ResultsDashboard } from './components/ResultsDashboard';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  const handleAnalysisComplete = () => {
    setCurrentView('results');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      
      {currentView === 'home' && <Hero onNavigate={handleNavigate} />}
      {currentView === 'upload' && <UploadInterface onAnalysisComplete={handleAnalysisComplete} />}
      {currentView === 'results' && <ResultsDashboard />}
    </div>
  );
}

export default App;