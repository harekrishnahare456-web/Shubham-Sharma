import React, { useState } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { ChatBot } from './components/ChatBot';
import { Disclaimer } from './components/Disclaimer';
import { analyzeChart } from './services/geminiService';
import { AnalysisResult } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<'analyze' | 'chat'>('analyze');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g., "data:image/png;base64,")
        const base64Content = base64String.split(',')[1];
        
        try {
          const result = await analyzeChart(base64Content);
          setAnalysisResult(result);
        } catch (err) {
          setError("Failed to analyze the image. Please try a clearer chart or try again later.");
        } finally {
          setIsAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("Error reading file.");
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-200 font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'chat' ? (
          <ChatBot />
        ) : (
          <>
            {error && (
               <div className="mb-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 flex items-center justify-between">
                 <span>{error}</span>
                 <button onClick={() => setError(null)}><i className="fa-solid fa-xmark"></i></button>
               </div>
            )}

            {!analysisResult ? (
              <FileUpload onFileSelect={handleFileSelect} isAnalyzing={isAnalyzing} />
            ) : (
              <AnalysisDashboard result={analysisResult} onReset={handleReset} />
            )}
          </>
        )}
      </main>

      <Disclaimer />
    </div>
  );
}

export default App;