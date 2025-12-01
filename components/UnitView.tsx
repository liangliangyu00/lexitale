import React, { useState } from 'react';
import { Unit, Story } from '../types';
import { ArrowLeft, Book, Headphones, Check, Mail, MessageSquare, FileText } from 'lucide-react';
import { playTTS } from '../services/geminiService';

interface UnitViewProps {
  unit: Unit;
  onBack: () => void;
  onOpenStory: (story: Story) => void;
}

const UnitView: React.FC<UnitViewProps> = ({ unit, onBack, onOpenStory }) => {
  const [activeTab, setActiveTab] = useState<'vocab' | 'stories'>('vocab');
  const [expandedWord, setExpandedWord] = useState<string | null>(null);

  const handlePlayAudio = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    playTTS(text);
  };

  const getStoryIcon = (format: string) => {
    switch (format) {
      case 'email': return <Mail size={18} />;
      case 'journal': return <FileText size={18} />;
      case 'chat': return <MessageSquare size={18} />;
      default: return <Book size={18} />;
    }
  };

  const getStoryTypeLabel = (format: string) => {
    switch (format) {
      case 'email': return 'Correspondence';
      case 'journal': return 'Inner Monologue';
      case 'chat': return 'Chat Log';
      default: return 'Narrative';
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 pb-20">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-primary mb-6 transition">
        <ArrowLeft size={18} className="mr-1" /> Back to Dashboard
      </button>

      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-200 pb-6">
        <div>
          <span className="text-sm font-bold text-primary tracking-wider uppercase">Unit {unit.id}</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mt-1">{unit.title}</h1>
          <p className="text-slate-500 mt-2 text-lg">{unit.description}</p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button
            onClick={() => setActiveTab('vocab')}
            className={`px-4 py-2 rounded-lg font-medium transition ${activeTab === 'vocab' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Vocabulary ({unit.words.length})
          </button>
          <button
            onClick={() => setActiveTab('stories')}
            className={`px-4 py-2 rounded-lg font-medium transition ${activeTab === 'stories' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Stories ({unit.stories.length})
          </button>
        </div>
      </div>

      {activeTab === 'vocab' ? (
        <div className="grid gap-4 md:grid-cols-2">
          {unit.words.map((word) => (
            <div 
              key={word.id} 
              className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition cursor-pointer"
              onClick={() => setExpandedWord(expandedWord === word.id ? null : word.id)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{word.term}</h3>
                  <div className="flex items-center gap-2 text-slate-500 text-sm font-serif italic mt-1">
                    <span>{word.phonetic}</span>
                  </div>
                </div>
                <button 
                  onClick={(e) => handlePlayAudio(e, word.term)}
                  className="p-2 text-primary hover:bg-primary/10 rounded-full transition"
                >
                  <Headphones size={20} />
                </button>
              </div>
              
              <div className={`mt-4 overflow-hidden transition-all ${expandedWord === word.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Definition</span>
                    <p className="text-slate-700">{word.definition}</p>
                    <p className="text-slate-500 text-sm">{word.translation}</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Example</span>
                    <p className="text-slate-700 italic">"{word.example}"</p>
                    <p className="text-slate-500 text-sm mt-1">{word.exampleTranslation}</p>
                  </div>
                </div>
              </div>
              
              {expandedWord !== word.id && (
                <div className="mt-2 text-sm text-slate-400">Click to expand details</div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg mb-6">
            <h3 className="text-indigo-900 font-bold mb-1">Immersive Reading</h3>
            <p className="text-indigo-800 text-sm">
              Read the following texts in order. The target vocabulary appears naturally within the story.
              Focus on the context of Elias and Nolan's interactions.
            </p>
          </div>
          
          {unit.stories.map((story, index) => (
            <div 
              key={story.id}
              className={`
                bg-white border rounded-xl p-6 flex justify-between items-center transition relative overflow-hidden
                ${story.isUnlocked ? 'hover:shadow-md hover:border-primary/50 cursor-pointer' : 'opacity-60 bg-slate-50 cursor-not-allowed'}
              `}
              onClick={() => story.isUnlocked && onOpenStory(story)}
            >
              <div className="flex items-center gap-4 z-10">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg
                  ${story.isRead ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}
                `}>
                  {story.isRead ? <Check size={24} /> : index + 1}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">{story.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wide font-semibold
                      ${story.format === 'email' ? 'bg-orange-100 text-orange-700' : 
                        story.format === 'journal' ? 'bg-purple-100 text-purple-700' : 
                        'bg-blue-100 text-blue-700'}
                    `}>
                      {getStoryIcon(story.format)}
                      {getStoryTypeLabel(story.format)}
                    </span>
                  </div>
                </div>
              </div>
              
              {story.isUnlocked ? (
                <button className="text-primary font-medium hover:underline z-10">Read</button>
              ) : (
                <span className="text-slate-400 text-sm z-10">Locked</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UnitView;
