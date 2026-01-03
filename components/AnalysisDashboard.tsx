import React from 'react';
import { AnalysisResult, NewsItem } from '../types';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const ConfidenceGauge: React.FC<{ score: number }> = ({ score }) => {
  const radius = 40;
  const stroke = 8;
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  const circumference = normalizedScore * 2 * Math.PI * radius / 100;
  
  let colorClass = "text-red-500";
  if (score >= 40) colorClass = "text-yellow-500";
  if (score >= 70) colorClass = "text-emerald-500";

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
       <svg className="transform -rotate-90 w-32 h-32">
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="currentColor"
          strokeWidth={stroke}
          fill="transparent"
          className="text-slate-700"
        />
        <circle
          cx="64"
          cy="64"
          r={radius}
          stroke="currentColor"
          strokeWidth={stroke}
          fill="transparent"
          strokeDasharray={`${2 * Math.PI * radius}`}
          strokeDashoffset={`${2 * Math.PI * radius - (normalizedScore / 100) * 2 * Math.PI * radius}`}
          className={colorClass}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={`text-2xl font-bold ${colorClass}`}>{score}%</span>
        <span className="text-xs text-slate-400 uppercase font-semibold">Conf.</span>
      </div>
    </div>
  );
};

const NewsCard: React.FC<{ news: NewsItem }> = ({ news }) => {
  const sentimentColor = news.sentiment === "Bullish" ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" : 
                         news.sentiment === "Bearish" ? "text-red-400 border-red-500/30 bg-red-500/10" : 
                         "text-yellow-400 border-yellow-500/30 bg-yellow-500/10";
  return (
    <div className={`p-4 rounded-lg border ${sentimentColor} mb-3`}>
      <div className="flex justify-between items-start mb-1">
        <span className="text-xs font-bold uppercase tracking-wide opacity-80">{news.sentiment}</span>
        <i className="fa-regular fa-newspaper text-xs opacity-60"></i>
      </div>
      <h4 className="text-sm font-semibold text-slate-200 mb-1">{news.headline}</h4>
      <p className="text-xs text-slate-400">{news.impact}</p>
    </div>
  );
};

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, onReset }) => {
  const decisionColor = result.decision === "Buy" ? "text-emerald-400" : result.decision === "Sell" ? "text-red-400" : "text-yellow-400";
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
         <h2 className="text-2xl font-bold text-white">Analysis Results</h2>
         <button onClick={onReset} className="text-sm text-slate-400 hover:text-white transition-colors">
            <i className="fa-solid fa-arrow-left mr-2"></i>Analyze Another
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Signal Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
                <i className={`fa-solid ${result.decision === 'Buy' ? 'fa-arrow-trend-up' : result.decision === 'Sell' ? 'fa-arrow-trend-down' : 'fa-hand'} text-9xl`}></i>
             </div>
             
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
               <ConfidenceGauge score={result.confidenceScore} />
               
               <div className="flex-1 w-full">
                 <div className="flex items-center justify-between mb-2">
                    <h3 className="text-3xl font-bold text-white">{result.assetName || "Unknown Asset"}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${result.trend === 'Bullish' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                      {result.trend} Trend
                    </span>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-xs text-slate-400 uppercase">Action</p>
                      <p className={`text-xl font-black uppercase ${decisionColor}`}>{result.decision}</p>
                    </div>
                    <div className="bg-slate-700/50 p-3 rounded-lg">
                      <p className="text-xs text-slate-400 uppercase">Entry Zone</p>
                      <p className="text-xl font-bold text-white">{result.entryZone}</p>
                    </div>
                 </div>

                 <div className="text-slate-300 text-sm leading-relaxed border-t border-slate-700 pt-4">
                   <p className="font-semibold mb-1 text-slate-200">AI Reasoning:</p>
                   {result.reasoning}
                 </div>
               </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
               <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-wider"><i className="fa-solid fa-shield-halved mr-2"></i>Key Levels</h3>
               <div className="space-y-3">
                 <div>
                    <span className="text-xs text-emerald-400 block mb-1">Support</span>
                    <div className="flex flex-wrap gap-2">
                      {result.supportLevels.length > 0 ? result.supportLevels.map((lvl, i) => (
                        <span key={i} className="px-2 py-1 bg-emerald-500/10 text-emerald-300 rounded text-xs border border-emerald-500/20">{lvl}</span>
                      )) : <span className="text-slate-500 text-xs italic">None detected</span>}
                    </div>
                 </div>
                 <div>
                    <span className="text-xs text-red-400 block mb-1">Resistance</span>
                    <div className="flex flex-wrap gap-2">
                      {result.resistanceLevels.length > 0 ? result.resistanceLevels.map((lvl, i) => (
                        <span key={i} className="px-2 py-1 bg-red-500/10 text-red-300 rounded text-xs border border-red-500/20">{lvl}</span>
                      )) : <span className="text-slate-500 text-xs italic">None detected</span>}
                    </div>
                 </div>
               </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
               <h3 className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-wider"><i className="fa-solid fa-magnifying-glass mr-2"></i>Patterns Detected</h3>
               {result.candlestickPatterns.length > 0 ? (
                 <ul className="space-y-3">
                   {result.candlestickPatterns.map((pat, i) => (
                     <li key={i} className="group relative">
                       <div className="flex items-center text-slate-300 text-sm cursor-help">
                         <i className="fa-solid fa-check text-emerald-500 mr-2 text-xs"></i>
                         <span className="border-b border-dotted border-slate-500 group-hover:text-white transition-colors">{pat.name}</span>
                         <i className="fa-solid fa-circle-info text-slate-500 text-[10px] ml-2 opacity-50 group-hover:opacity-100 transition-opacity"></i>
                       </div>
                       
                       {/* Tooltip */}
                       <div className="absolute bottom-full left-0 mb-2 w-64 hidden group-hover:block z-50 pointer-events-none">
                         <div className="bg-slate-900 text-slate-200 text-xs rounded-lg p-3 shadow-xl border border-slate-700 relative animate-fade-in">
                           <span className="font-semibold text-emerald-400 block mb-1">{pat.name}</span>
                           {pat.explanation}
                           {/* Arrow */}
                           <div className="absolute -bottom-1 left-4 w-2 h-2 bg-slate-900 border-b border-r border-slate-700 transform rotate-45"></div>
                         </div>
                       </div>
                     </li>
                   ))}
                 </ul>
               ) : (
                 <p className="text-slate-500 text-sm italic">No significant patterns detected in this timeframe.</p>
               )}
            </div>
          </div>
        </div>

        {/* News & Fundamentals Sidebar */}
        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 h-full">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-lg font-bold text-white">Market Intel</h3>
             <span className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded">Live Data</span>
           </div>
           
           <div className="space-y-4">
             {result.newsAnalysis && result.newsAnalysis.length > 0 ? (
               result.newsAnalysis.map((item, i) => (
                 <NewsCard key={i} news={item} />
               ))
             ) : (
               <div className="text-center py-10 text-slate-500">
                 <i className="fa-regular fa-newspaper text-3xl mb-3 block"></i>
                 No specific high-impact news found.
               </div>
             )}
           </div>

           <div className="mt-6 pt-6 border-t border-slate-700">
              <div className="flex justify-between items-center text-sm mb-2">
                <span className="text-slate-400">Risk Assessment</span>
                <span className={`font-bold ${result.riskLevel === 'High' ? 'text-red-400' : result.riskLevel === 'Medium' ? 'text-yellow-400' : 'text-emerald-400'}`}>
                  {result.riskLevel}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5">
                <div 
                  className={`h-1.5 rounded-full ${result.riskLevel === 'High' ? 'bg-red-500 w-full' : result.riskLevel === 'Medium' ? 'bg-yellow-500 w-2/3' : 'bg-emerald-500 w-1/3'}`}
                ></div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};