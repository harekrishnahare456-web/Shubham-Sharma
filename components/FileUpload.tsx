import React, { useState } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isAnalyzing: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto mt-12 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Identify the Edge
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-slate-400">
          Upload your chart. Let AI analyze technicals and fundamentals for high-probability setups.
        </p>
      </div>

      <div
        className={`relative group border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ease-in-out ${
          dragActive ? "border-emerald-500 bg-slate-800/50" : "border-slate-700 bg-slate-800/30 hover:bg-slate-800/50"
        } ${isAnalyzing ? "opacity-50 pointer-events-none" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          accept="image/*"
          onChange={handleChange}
          disabled={isAnalyzing}
        />
        
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className={`p-4 rounded-full bg-slate-700/50 text-emerald-400 group-hover:scale-110 transition-transform duration-300`}>
            {isAnalyzing ? (
              <i className="fa-solid fa-circle-notch fa-spin text-4xl"></i>
            ) : (
              <i className="fa-solid fa-cloud-arrow-up text-4xl"></i>
            )}
          </div>
          
          <div className="space-y-1">
            <p className="text-lg font-medium text-white">
              {isAnalyzing ? "Analyzing Market Structure..." : "Click to upload or drag and drop"}
            </p>
            <p className="text-sm text-slate-400">
              PNG, JPG up to 10MB
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 text-center text-sm text-slate-500">
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-layer-group mb-2 text-slate-400"></i>
          <span>Structure & Patterns</span>
        </div>
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-newspaper mb-2 text-slate-400"></i>
          <span>News Sentiment</span>
        </div>
        <div className="flex flex-col items-center">
          <i className="fa-solid fa-bullseye mb-2 text-slate-400"></i>
          <span>Trade Confluence</span>
        </div>
      </div>
    </div>
  );
};