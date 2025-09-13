import React, { useState } from 'react';
import { Upload, FileText, Play, CheckCircle, Loader } from 'lucide-react';

interface UploadInterfaceProps {
  onAnalysisComplete: () => void;
}

export function UploadInterface({ onAnalysisComplete }: UploadInterfaceProps) {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.name.endsWith('.fasta') || droppedFile.name.endsWith('.fastq') || droppedFile.name.endsWith('.fa'))) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const startAnalysis = () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setProgress(0);

    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setTimeout(() => {
            onAnalysisComplete();
          }, 1000);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">eDNA Sequence Analysis</h2>
          <p className="text-xl text-gray-600">
            Upload your eDNA sequencing data for AI-driven biodiversity assessment
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Upload eDNA Data</h3>
          
          <div
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
              dragOver 
                ? 'border-blue-500 bg-blue-50' 
                : file 
                ? 'border-green-500 bg-green-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {file ? (
              <div className="flex items-center justify-center space-x-3">
                <FileText className="w-8 h-8 text-green-600" />
                <span className="text-lg text-gray-900">{file.name}</span>
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            ) : (
              <div>
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  Drop your eDNA files here
                </h4>
                <p className="text-gray-600 mb-4">
                  Supports FASTA, FASTQ formats
                </p>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept=".fasta,.fastq,.fa,.fq"
                  onChange={handleFileSelect}
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors"
                >
                  Choose File
                </label>
              </div>
            )}
          </div>

          {file && !isAnalyzing && progress < 100 && (
            <div className="mt-6">
              <button
                onClick={startAnalysis}
                className="w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all flex items-center justify-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Start AI Analysis</span>
              </button>
            </div>
          )}

          {isAnalyzing && (
            <div className="mt-6">
              <div className="flex items-center justify-center mb-4">
                <Loader className="w-6 h-6 text-blue-600 animate-spin mr-2" />
                <span className="text-lg font-medium text-gray-900">
                  Analyzing eDNA sequences...
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div 
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-center text-gray-600 mt-2">{Math.round(progress)}% complete</p>
            </div>
          )}

          {progress >= 100 && (
            <div className="mt-6 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-green-600 mb-2">
                Analysis Complete!
              </h4>
              <p className="text-gray-600">Redirecting to results...</p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Supported Formats</h4>
            <ul className="text-gray-600 space-y-1">
              <li>• FASTA (.fasta, .fa)</li>
              <li>• FASTQ (.fastq, .fq)</li>
              <li>• Compressed files (.gz)</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Analysis Pipeline</h4>
            <ul className="text-gray-600 space-y-1">
              <li>• Quality filtering</li>
              <li>• AI-based classification</li>
              <li>• Abundance estimation</li>
              <li>• Diversity metrics</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Processing Time</h4>
            <ul className="text-gray-600 space-y-1">
              <li>• Small files (&lt;1MB): ~30s</li>
              <li>• Medium files (&lt;10MB): ~2min</li>
              <li>• Large files (&lt;100MB): ~5min</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}