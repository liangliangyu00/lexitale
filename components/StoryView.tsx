
import React, { useState } from 'react';
import { Story, Word } from '../types';
import { ArrowLeft, BookOpen, X, Send } from 'lucide-react';

interface StoryViewProps {
  story: Story;
  words: Word[];
  onBack: () => void;
  onComplete: () => void;
}

const StoryView: React.FC<StoryViewProps> = ({ story, words, onBack, onComplete }) => {
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  // Helper to highlight words within text
  const renderHighlightedText = (text: string) => {
    const escapeRegExp = (string: string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const sortedWords = [...words].sort((a, b) => b.term.length - a.term.length);
    const pattern = new RegExp(`\\b(${sortedWords.map(w => escapeRegExp(w.term)).join('|')})\\b`, 'gi');
    const parts = text.split(pattern);
    
    return parts.map((part, i) => {
      const matchedWord = words.find(w => w.term.toLowerCase() === part.toLowerCase());
      if (matchedWord) {
        return (
          <span
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedWord(matchedWord);
            }}
            className="highlight-word text-blue-800 font-medium"
          >
            {part}
          </span>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  const renderContent = () => {
    // --- CHAT FORMAT ---
    if (story.format === 'chat') {
      const lines = story.content.split('\n');
      return (
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 md:p-6 max-w-lg mx-auto shadow-inner">
          <div className="flex flex-col gap-3">
            {lines.map((line, i) => {
              if (!line.trim()) return null;
              const parts = line.split(':');
              const speaker = parts[0].trim();
              const message = parts.slice(1).join(':').trim();
              
              // Elias (or Speaker 1) on Right, Nolan (or Speaker 2) on Left
              // We assume 'Elias' is usually the proactive/dominant one -> Right side (Blue)
              // Or just alternate based on name. Let's say Elias = Right, Nolan = Left for consistency in this story.
              const isElias = speaker.toLowerCase().includes('elias');
              
              return (
                <div key={i} className={`flex ${isElias ? 'justify-end' : 'justify-start'}`}>
                  <div className={`
                    max-w-[85%] rounded-2xl px-4 py-2 text-sm md:text-base shadow-sm
                    ${isElias ? 'bg-blue-500 text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'}
                  `}>
                    <p className="font-bold text-xs opacity-70 mb-0.5">{speaker}</p>
                    <p>{renderHighlightedText(message)}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 border-t border-slate-200 pt-3 flex gap-2">
             <div className="bg-white rounded-full h-10 flex-1 border border-slate-300"></div>
             <div className="bg-blue-500 rounded-full w-10 h-10 flex items-center justify-center text-white"><Send size={18} /></div>
          </div>
        </div>
      );
    }
    
    // --- EMAIL FORMAT ---
    if (story.format === 'email') {
      return (
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6 md:p-8 font-sans text-base md:text-lg text-slate-800">
          <div className="border-b border-slate-100 pb-4 mb-4 text-sm text-slate-500 font-mono bg-slate-50 p-4 rounded">
             {/* Simple header simulation */}
             <div className="flex gap-2"><span className="font-bold text-slate-400">Subject:</span> <span className="text-slate-700 font-medium">{story.title}</span></div>
          </div>
          <div className="whitespace-pre-wrap leading-loose">
            {renderHighlightedText(story.content)}
          </div>
        </div>
      );
    }
    
    // --- JOURNAL / SOCIAL FORMAT ---
    if (story.format === 'journal') {
      return (
        <div className="bg-[#1a1a1a] text-slate-200 p-6 md:p-8 rounded-lg shadow-2xl font-mono text-sm md:text-base border-l-4 border-emerald-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-bold text-6xl text-white">LOG</div>
          <div className="whitespace-pre-wrap leading-loose relative z-10">
            {renderHighlightedText(story.content)}
          </div>
        </div>
      );
    }

    // --- DEFAULT NARRATIVE ---
    return (
      <div className="text-lg md:text-xl text-slate-800 font-serif whitespace-pre-wrap leading-loose">
        {renderHighlightedText(story.content)}
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 min-h-screen flex flex-col relative pb-32">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 sticky top-0 bg-surface/95 backdrop-blur py-4 z-20">
        <button onClick={onBack} className="flex items-center text-slate-500 hover:text-primary transition font-medium">
          <ArrowLeft size={20} className="mr-1" /> Back
        </button>
        
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-200 px-3 py-1 rounded-full">
          {story.format}
        </div>
      </div>

      {/* Title */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 font-serif mb-2">{story.title}</h1>
      </div>

      {/* Content */}
      <article className="mb-8">
        {renderContent()}
      </article>

      {/* Popover for Word Definition */}
      {selectedWord && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center pointer-events-none">
          <div 
            className="absolute inset-0 bg-black/20 pointer-events-auto backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedWord(null)}
          />
          
          <div className="bg-white w-full md:w-96 md:rounded-2xl shadow-2xl p-6 pointer-events-auto animate-slide-up md:animate-fade-in relative m-4 border border-slate-100">
             <button 
                onClick={() => setSelectedWord(null)}
                className="absolute top-4 right-4 text-slate-300 hover:text-slate-600 transition"
              >
                <X size={20} />
              </button>
            
            <h3 className="text-3xl font-bold text-slate-800 mb-1 font-serif">{selectedWord.term}</h3>
            <span className="text-slate-400 font-mono text-sm mb-4 block">{selectedWord.phonetic}</span>
            
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-wider mb-1 block">Meaning</span>
                <p className="text-xl text-slate-900 font-medium">{selectedWord.translation}</p>
                <p className="text-slate-500 text-sm mt-1">{selectedWord.definition}</p>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-slate-700 italic text-base">"{selectedWord.example}"</p>
                <p className="text-slate-400 text-sm mt-2 pt-2 border-t border-slate-200">{selectedWord.exampleTranslation}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Complete Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t border-slate-200 flex justify-center z-20 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        {!story.isRead ? (
          <button 
            onClick={onComplete}
            className="w-full md:w-auto bg-primary text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-primary/30 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 text-lg"
          >
            <BookOpen size={22} />
            Mark as Read & Continue
          </button>
        ) : (
          <button 
             onClick={onBack}
             className="w-full md:w-auto bg-slate-100 text-slate-600 px-10 py-4 rounded-full font-bold hover:bg-slate-200 transition-all"
          >
            Return to Unit
          </button>
        )}
      </div>
    </div>
  );
};

export default StoryView;
