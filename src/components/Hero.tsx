import React from 'react';
import { Waves, Microscope, BarChart3, Zap } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Revolutionizing Deep-Sea Biodiversity Discovery
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our AI-driven pipeline identifies eukaryotic taxa and assesses biodiversity directly from 
            raw eDNA reads, minimizing reliance on incomplete reference databases while discovering 
            novel deep-sea species.
          </p>
          <button
            onClick={() => onNavigate('upload')}
            className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Analysis
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Waves className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Deep-Sea Focus</h3>
            <p className="text-gray-600">
              Specialized for abyssal plains, hydrothermal vents, and seamounts with poor database representation.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Microscope className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">AI-Driven Classification</h3>
            <p className="text-gray-600">
              Deep learning models trained to identify eukaryotic taxa without database dependency.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Biodiversity Assessment</h3>
            <p className="text-gray-600">
              Comprehensive abundance estimation and diversity metrics for ecosystem monitoring.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Optimized Pipeline</h3>
            <p className="text-gray-600">
              Reduced computational time through efficient workflows and unsupervised learning.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Problem We Solve</h3>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Traditional Challenges</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Poor representation in reference databases (SILVA, PR2, NCBI)
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Misclassifications and unassigned reads
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Underestimation of deep-sea biodiversity
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  High computational time requirements
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Our Solution</h4>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Database-independent AI classification
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Novel taxa discovery capabilities
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Accurate biodiversity assessments
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  Optimized computational workflows
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}