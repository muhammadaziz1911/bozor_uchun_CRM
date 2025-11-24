import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Save, RotateCcw } from 'lucide-react';

export const Settings: React.FC = () => {
  const { strings, updateString, resetStrings } = useApp();
  const [filter, setFilter] = useState('');

  // Convert strings object to array for mapping
  const stringList = Object.entries(strings).filter(([key, val]) => 
    key.toLowerCase().includes(filter.toLowerCase()) || 
    val.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col h-[calc(100vh-6rem)]">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">{strings['set_title']}</h2>
          <p className="text-slate-500 text-sm mt-1">{strings['set_desc']}</p>
        </div>
        <button 
          onClick={resetStrings}
          className="flex items-center gap-2 text-sm text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
        >
          <RotateCcw size={16} />
          {strings['set_reset']}
        </button>
      </div>

      <div className="p-4 bg-slate-50 border-b border-slate-100">
        <input 
          type="text" 
          placeholder="Matnlarni qidirish..." 
          className="w-full max-w-md px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stringList.map(([key, value]) => (
            <div key={key} className="group">
              <label className="block text-xs font-mono text-slate-400 mb-1">{key}</label>
              <div className="relative">
                <input
                  type="text"
                  value={value}
                  onChange={(e) => updateString(key, e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all text-slate-800"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600">
                  <Save size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};