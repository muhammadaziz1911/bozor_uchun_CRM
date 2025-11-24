import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { analyzeBusinessData } from '../services/geminiService';
import { BrainCircuit, Sparkles, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export const AIAnalysis: React.FC = () => {
  const { products, sales, strings } = useApp();
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeBusinessData(products, sales);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-indigo-900 to-violet-900 rounded-2xl p-8 text-white shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <BrainCircuit className="text-violet-300" size={32} />
            <h2 className="text-2xl font-bold">{strings['ai_title']}</h2>
          </div>
          <p className="text-violet-200 max-w-xl mb-8 text-lg leading-relaxed">
            {strings['ai_desc']}
          </p>
          
          <button 
            onClick={handleAnalyze}
            disabled={loading}
            className="flex items-center gap-2 bg-white text-violet-900 px-6 py-3 rounded-xl font-bold hover:bg-violet-50 transition-colors disabled:opacity-70"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
            {loading ? strings['ai_loading'] : strings['ai_btn_analyze']}
          </button>
        </div>
      </div>

      {analysis && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="prose prose-slate prose-headings:text-indigo-900 prose-strong:text-emerald-700 max-w-none">
            <ReactMarkdown>{analysis}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};