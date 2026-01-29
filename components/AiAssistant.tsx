
import React, { useState, useEffect } from 'react';
import { Sparkles, BrainCircuit, Lightbulb, RefreshCw } from 'lucide-react';
import { Expense, Bill } from '../types';
import { getGeminiInsights } from '../services/geminiService';

interface AiAssistantProps {
  expenses: Expense[];
  bills: Bill[];
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ expenses, bills }) => {
  const [insights, setInsights] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    const text = await getGeminiInsights(expenses, bills);
    setInsights(text || '');
    setLoading(false);
  };

  useEffect(() => {
    if (expenses.length > 0 || bills.length > 0) {
      fetchInsights();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div className="text-center space-y-4">
        <div className="inline-flex p-4 bg-indigo-100 rounded-3xl text-indigo-600 mb-2">
          <BrainCircuit size={40} />
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight">AI Financial Brain</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          I've analyzed your data. Here are my strategic insights to help you save more and spend smarter.
        </p>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl shadow-indigo-100/50 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Sparkles size={120} />
        </div>
        
        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
            <RefreshCw className="text-indigo-600 animate-spin" size={32} />
            <p className="text-slate-400 font-medium animate-pulse">Consulting the oracle...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="text-amber-500" />
              <h3 className="text-xl font-bold">Personalized Strategy</h3>
            </div>
            
            <div className="prose prose-slate prose-lg">
              {insights ? (
                <div className="text-slate-700 leading-relaxed whitespace-pre-line bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  {insights}
                </div>
              ) : (
                <p className="text-slate-400 italic text-center py-8">
                  Add more financial data to unlock AI insights!
                </p>
              )}
            </div>

            <button 
              onClick={fetchInsights}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-[0.98]"
            >
              <RefreshCw size={20} />
              Refresh Insights
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
          <h4 className="text-emerald-800 font-bold mb-2">What I Look For</h4>
          <ul className="text-sm text-emerald-700 space-y-2">
            <li>• Overspending in minor categories</li>
            <li>• Upcoming bill peaks</li>
            <li>• Possible savings opportunities</li>
          </ul>
        </div>
        <div className="bg-violet-50 p-6 rounded-3xl border border-violet-100">
          <h4 className="text-violet-800 font-bold mb-2">Safe & Private</h4>
          <p className="text-sm text-violet-700 leading-relaxed">
            Your data is analyzed securely using Gemini 3 Flash. We focus on patterns, not personal identifiers.
          </p>
        </div>
      </div>
    </div>
  );
};
