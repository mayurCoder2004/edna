import React from 'react';
import { Dna, Waves, Search } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-700 p-2 rounded-lg">
              <Dna className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">DeepSea eDNA</h1>
              <p className="text-blue-200 text-sm">AI-Driven Biodiversity Analysis</p>
            </div>
          </div>
          
          <nav className="flex space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentView === 'home' 
                  ? 'bg-blue-700 text-white' 
                  : 'text-blue-200 hover:text-white hover:bg-blue-700'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => onNavigate('upload')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentView === 'upload' 
                  ? 'bg-blue-700 text-white' 
                  : 'text-blue-200 hover:text-white hover:bg-blue-700'
              }`}
            >
              Analysis
            </button>
            <button
              onClick={() => onNavigate('results')}
              className={`px-4 py-2 rounded-lg transition-all ${
                currentView === 'results' 
                  ? 'bg-blue-700 text-white' 
                  : 'text-blue-200 hover:text-white hover:bg-blue-700'
              }`}
            >
              Results
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}