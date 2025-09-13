import React, { useState } from 'react';
import { BarChart3, PieChart, Download, Eye, Filter, TrendingUp } from 'lucide-react';

export function ResultsDashboard() {
  const [selectedMetric, setSelectedMetric] = useState('taxonomy');

  // Mock data for demonstration
  const taxonomyData = [
    { kingdom: 'Protista', count: 245, percentage: 42.3 },
    { kingdom: 'Cnidaria', count: 156, percentage: 26.9 },
    { kingdom: 'Porifera', count: 89, percentage: 15.4 },
    { kingdom: 'Nematoda', count: 67, percentage: 11.6 },
    { kingdom: 'Arthropoda', count: 22, percentage: 3.8 },
  ];

  const diversityMetrics = {
    shannonIndex: 3.42,
    simpsonIndex: 0.85,
    speciesRichness: 127,
    evenness: 0.73,
    novelTaxa: 23,
    totalReads: 15847
  };

  const abundanceData = [
    { species: 'Bathycoccus prasinos', abundance: 1245, confidence: 0.94 },
    { species: 'Pelagomonas calceolata', abundance: 987, confidence: 0.91 },
    { species: 'Ostreococcus tauri', abundance: 756, confidence: 0.88 },
    { species: 'Micromonas pusilla', abundance: 623, confidence: 0.92 },
    { species: 'Novel Protist Sp.1', abundance: 445, confidence: 0.79 },
    { species: 'Chrysochromulina sp.', abundance: 334, confidence: 0.86 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Analysis Results</h2>
          <p className="text-xl text-gray-600">
            AI-driven biodiversity assessment from your eDNA sample
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{diversityMetrics.speciesRichness}</div>
            <div className="text-gray-600">Species Detected</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{diversityMetrics.novelTaxa}</div>
            <div className="text-gray-600">Novel Taxa</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">{diversityMetrics.shannonIndex}</div>
            <div className="text-gray-600">Shannon Index</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">{diversityMetrics.simpsonIndex}</div>
            <div className="text-gray-600">Simpson Index</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-teal-600 mb-2">{diversityMetrics.evenness}</div>
            <div className="text-gray-600">Evenness</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <div className="text-3xl font-bold text-gray-700 mb-2">{diversityMetrics.totalReads.toLocaleString()}</div>
            <div className="text-gray-600">Total Reads</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-2 mb-8">
          <div className="flex space-x-2">
            {['taxonomy', 'abundance', 'diversity', 'novel'].map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-6 py-3 rounded-lg font-medium transition-all capitalize ${
                  selectedMetric === metric 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {metric === 'novel' ? 'Novel Taxa' : metric}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-gray-900 capitalize">
                  {selectedMetric === 'novel' ? 'Novel Taxa Distribution' : `${selectedMetric} Analysis`}
                </h3>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700">
                    <Filter className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {selectedMetric === 'taxonomy' && (
                <div className="space-y-4">
                  {taxonomyData.map((item, index) => (
                    <div key={item.kingdom} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-4 h-4 rounded-full bg-blue-${(index + 1) * 100}`}></div>
                        <span className="font-medium text-gray-900">{item.kingdom}</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="text-gray-600">{item.count} sequences</span>
                        <span className="font-semibold text-gray-900">{item.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedMetric === 'abundance' && (
                <div className="space-y-4">
                  {abundanceData.map((item, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{item.species}</span>
                        <span className="text-sm text-gray-500">Confidence: {(item.confidence * 100).toFixed(1)}%</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full"
                            style={{ width: `${(item.abundance / 1245) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">{item.abundance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedMetric === 'diversity' && (
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                    <h4 className="text-lg font-semibold text-blue-900 mb-4">Alpha Diversity</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Shannon Index:</span>
                        <span className="font-bold text-blue-900">{diversityMetrics.shannonIndex}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Simpson Index:</span>
                        <span className="font-bold text-blue-900">{diversityMetrics.simpsonIndex}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Evenness:</span>
                        <span className="font-bold text-blue-900">{diversityMetrics.evenness}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                    <h4 className="text-lg font-semibold text-green-900 mb-4">Species Richness</h4>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-700 mb-2">{diversityMetrics.speciesRichness}</div>
                      <div className="text-green-600">Unique Species</div>
                      <div className="mt-4 flex items-center justify-center text-green-700">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span className="text-sm">High diversity detected</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedMetric === 'novel' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
                    <h4 className="text-xl font-semibold text-purple-900 mb-4">Novel Taxa Discovery</h4>
                    <p className="text-purple-700 mb-4">
                      Our AI model identified {diversityMetrics.novelTaxa} potentially novel taxa that show 
                      significant divergence from known species in reference databases.
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-purple-600">15</div>
                        <div className="text-sm text-purple-700">Novel Protists</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">5</div>
                        <div className="text-sm text-purple-700">Novel Cnidarians</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-600">3</div>
                        <div className="text-sm text-purple-700">Unknown Taxa</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { name: 'Novel Protist Sp.1', similarity: 67.3, confidence: 0.89 },
                      { name: 'Novel Cnidarian Sp.2', similarity: 72.1, confidence: 0.85 },
                      { name: 'Unknown Eukaryote Sp.1', similarity: 54.8, confidence: 0.77 },
                      { name: 'Novel Protist Sp.3', similarity: 69.5, confidence: 0.82 }
                    ].map((item, index) => (
                      <div key={index} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-purple-900">{item.name}</span>
                          <span className="text-sm text-purple-600">Confidence: {(item.confidence * 100).toFixed(1)}%</span>
                        </div>
                        <div className="text-sm text-purple-700">
                          Max similarity to known species: {item.similarity}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                Sample Information
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sample ID:</span>
                  <span className="font-medium">DS_2025_001</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">Indian Ocean</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Depth:</span>
                  <span className="font-medium">3,247m</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sample Type:</span>
                  <span className="font-medium">Sediment</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Processed:</span>
                  <span className="font-medium">Jan 15, 2025</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Export Results</h4>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Download Report (PDF)
                </button>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Export Data (CSV)
                </button>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" />
                  Taxonomy File (JSON)
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl shadow-lg p-6 border border-orange-200">
              <h4 className="text-lg font-semibold text-orange-900 mb-3">Key Findings</h4>
              <ul className="text-sm space-y-2 text-orange-800">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  High diversity ecosystem detected
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  23 potentially novel species identified
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  Dominant protist communities
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  Requires further taxonomic validation
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}