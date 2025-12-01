import React from 'react';
import { Unit } from '../types';
import { Lock, CheckCircle, BookOpen, Star } from 'lucide-react';

interface DashboardProps {
  units: Unit[];
  onSelectUnit: (unitId: number) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ units, onSelectUnit }) => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-serif font-bold text-slate-800 mb-4">Your Learning Journey</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          5000 essential words. 100 Units. Immersive Stories.
          Select a unit to begin your adventure.
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {units.map((unit) => (
          <button
            key={unit.id}
            onClick={() => unit.status !== 'locked' && onSelectUnit(unit.id)}
            disabled={unit.status === 'locked'}
            className={`
              relative p-6 rounded-xl border-2 text-left transition-all duration-300 group
              ${unit.status === 'locked' 
                ? 'bg-slate-50 border-slate-200 cursor-not-allowed opacity-70' 
                : 'bg-white border-slate-200 hover:border-primary hover:shadow-lg cursor-pointer'
              }
              ${unit.status === 'active' ? 'ring-2 ring-primary ring-offset-2 border-primary' : ''}
              ${unit.status === 'completed' ? 'border-secondary bg-emerald-50' : ''}
            `}
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`
                text-sm font-bold px-2 py-1 rounded
                ${unit.status === 'completed' ? 'bg-secondary text-white' : 'bg-slate-100 text-slate-500'}
              `}>
                Unit {unit.id}
              </span>
              {unit.status === 'locked' && <Lock size={16} className="text-slate-400" />}
              {unit.status === 'completed' && <CheckCircle size={18} className="text-secondary" />}
              {unit.status === 'active' && <Star size={18} className="text-accent fill-accent" />}
            </div>

            <h3 className="font-serif font-semibold text-slate-800 mb-1 line-clamp-2">
              {unit.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-4">
              {unit.description}
            </p>

            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${unit.status === 'completed' ? 'bg-secondary' : 'bg-primary'}`} 
                style={{ width: `${unit.progress}%` }}
              />
            </div>
            
            {unit.status !== 'locked' && (
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;