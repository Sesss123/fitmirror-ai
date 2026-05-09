import { FitResult } from '@/lib/types';
import { CheckCircle2, AlertTriangle, Info, TrendingUp } from 'lucide-react';

interface Props {
  result: FitResult;
}

export default function FitScoreCard({ result }: Props) {
  const { recommendedSize, fitConfidence, warnings, tightAreas, looseAreas } = result;

  const getConfidenceColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400';
    if (score >= 70) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getConfidenceBg = (score: number) => {
    if (score >= 90) return 'bg-emerald-500/20';
    if (score >= 70) return 'bg-amber-500/20';
    return 'bg-rose-500/20';
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Fit Recommendation</h3>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getConfidenceBg(fitConfidence)} ${getConfidenceColor(fitConfidence)}`}>
          {fitConfidence}% Confidence
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex-1 text-center p-4 bg-white/5 rounded-xl border border-white/5">
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Recommended Size</p>
          <p className="text-4xl font-black text-white">{recommendedSize}</p>
        </div>
        
        <div className="flex flex-col gap-2">
          {tightAreas.length > 0 && (
            <div className="flex items-center gap-2 text-rose-400 text-xs">
              <AlertTriangle className="w-3 h-3" />
              <span>Tight in: {tightAreas.join(', ')}</span>
            </div>
          )}
          {looseAreas.length > 0 && (
            <div className="flex items-center gap-2 text-amber-400 text-xs">
              <Info className="w-3 h-3" />
              <span>Loose in: {looseAreas.join(', ')}</span>
            </div>
          )}
          {tightAreas.length === 0 && looseAreas.length === 0 && (
            <div className="flex items-center gap-2 text-emerald-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              <span>Perfect proportion match</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Analysis Insights</p>
        <div className="space-y-2">
          {warnings.length > 0 ? (
            warnings.map((warning, i) => (
              <div key={i} className="flex gap-3 p-3 bg-white/5 rounded-lg border border-white/5 items-start">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-sm text-gray-300 leading-snug">{warning}</p>
              </div>
            ))
          ) : (
            <div className="flex gap-3 p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20 items-center">
              <TrendingUp className="w-4 h-4 text-indigo-400 shrink-0" />
              <p className="text-sm text-gray-300">This size perfectly matches your body profile.</p>
            </div>
          )}
        </div>
      </div>

      <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]">
        Add Size {recommendedSize} to Cart
      </button>
    </div>
  );
}
