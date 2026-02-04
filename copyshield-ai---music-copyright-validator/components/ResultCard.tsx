
import React from 'react';
import { CopyrightResult } from '../types';

interface ResultCardProps {
  result: CopyrightResult;
  onReset: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const isSafe = result.isCopyrighted === 'NO';
  const isUnknown = result.isCopyrighted === 'UNKNOWN';

  const labels = Array.isArray(result.labels) ? result.labels : [];
  const sources = Array.isArray(result.sources) ? result.sources : [];

  const getRiskColor = (score: number) => {
    if (score <= 30) return 'text-emerald-400';
    if (score <= 70) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getRiskBg = (score: number) => {
    if (score <= 30) return 'bg-emerald-400';
    if (score <= 70) return 'bg-amber-400';
    return 'bg-rose-400';
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4 animate-in fade-in zoom-in duration-500">
      {/* Risk Score Highlight Header */}
      <div className="w-full glass p-6 rounded-3xl border border-white/10 flex items-center justify-between gap-6 shadow-xl">
        <div className="flex flex-col">
          <span className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mb-1">Overall Risk Level</span>
          <span className={`text-2xl font-black uppercase tracking-tight ${getRiskColor(result.riskScore)}`}>
            {result.riskLevel} Risk
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-white text-3xl font-black">{result.riskScore}<span className="text-lg text-slate-500 font-medium">/100</span></span>
            <span className="text-slate-400 text-[10px] font-medium">Copyright Risk Score</span>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-white/5 relative flex items-center justify-center">
             <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
               <circle
                 cx="18" cy="18" r="15"
                 fill="none" stroke="currentColor"
                 strokeWidth="3"
                 className="text-white/5"
               />
               <circle
                 cx="18" cy="18" r="15"
                 fill="none" stroke="currentColor"
                 strokeWidth="3"
                 strokeDasharray="100"
                 strokeDashoffset={100 - result.riskScore}
                 className={getRiskColor(result.riskScore)}
                 strokeLinecap="round"
               />
             </svg>
          </div>
        </div>
      </div>

      {/* Royalty Free Badge */}
      {isSafe && (
        <div className="w-full bg-emerald-500/20 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-center gap-3 animate-pulse shadow-lg shadow-emerald-500/10">
          <div className="bg-emerald-500 rounded-full p-1">
            <svg className="w-5 h-5 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-emerald-400 font-extrabold uppercase tracking-widest text-sm text-center">
            Royalty Free - Safe for Content Creation
          </span>
        </div>
      )}

      <div className="w-full glass p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Progress bar visual for risk score at the top of the card */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <div className={`h-full ${getRiskBg(result.riskScore)} transition-all duration-1000 ease-out`} style={{ width: `${result.riskScore}%` }}></div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <div className="mb-6">
               <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${
                 isSafe ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 
                 isUnknown ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 
                 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
               }`}>
                 {isSafe ? 'Free Use (Low Risk)' : isUnknown ? 'Needs Verification' : 'Copyright Protected'}
               </div>
               <h2 className="text-3xl font-bold text-white leading-tight">{result.songName || 'Unknown Title'}</h2>
               <p className="text-slate-400 text-lg">by {result.artist || 'Unknown Artist'}</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Ownership (Rights Holder)</p>
                 <p className="text-white font-medium">{result.owner}</p>
                 {labels.length > 0 && (
                   <p className="text-slate-400 text-sm mt-1">{labels.join(' • ')}</p>
                 )}
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Licensing & Policies</p>
                 <p className="text-slate-300 text-sm leading-relaxed">{result.licensingInfo}</p>
              </div>

              {result.analysisReasoning && (
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Risk Logic</p>
                   <p className="text-slate-400 text-sm italic">"{result.analysisReasoning}"</p>
                </div>
              )}
            </div>

            {sources.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Analysis Sources</p>
                <div className="flex flex-wrap gap-2 mb-8">
                   {sources.map((src, i) => (
                     <a 
                       key={i} 
                       href={src.uri} 
                       target="_blank" 
                       rel="noopener noreferrer" 
                       className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs text-slate-400 flex items-center gap-1 transition-colors"
                     >
                       {src.title}
                       <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                     </a>
                   ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <button 
          onClick={onReset}
          className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
        >
          Analyze another link
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
