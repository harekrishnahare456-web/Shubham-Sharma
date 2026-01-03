import React from 'react';

export const Disclaimer: React.FC = () => {
  return (
    <footer className="mt-auto py-8 text-center text-slate-600 text-xs px-4">
      <div className="max-w-3xl mx-auto space-y-2">
        <p>
          <i className="fa-solid fa-circle-exclamation mr-1"></i>
          <strong>Disclaimer:</strong> This tool is for educational and analytical purposes only. 
          It does not constitute financial advice. Trading financial markets involves significant risk.
        </p>
        <p>
          Generated confidence scores are probabilistic assessments based on historical data patterns and do not guarantee future results.
          Always perform your own due diligence.
        </p>
      </div>
    </footer>
  );
};