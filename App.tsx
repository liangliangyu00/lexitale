import React, { useState, useEffect } from 'react';
import { AppState, Story } from './types';
import Dashboard from './components/Dashboard';
import UnitView from './components/UnitView';
import StoryView from './components/StoryView';
import { initGemini } from './services/geminiService';
import { STATIC_UNITS } from './data';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    currentView: 'dashboard',
    activeUnitId: null,
    activeStoryId: null,
    units: STATIC_UNITS, // Initial load from static data
    userApiKey: null,
  });

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('lexitale_state_v2'); // Versioned key to avoid conflicts with old schema
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // We merge saved progress with static content to ensure content updates (like typos) are reflected
        // while preserving user progress (status, isRead, unlocked)
        const mergedUnits = STATIC_UNITS.map(staticUnit => {
          const savedUnit = parsed.units.find((u: any) => u.id === staticUnit.id);
          if (savedUnit) {
            return {
              ...staticUnit,
              status: savedUnit.status,
              progress: savedUnit.progress,
              stories: staticUnit.stories.map(staticStory => {
                const savedStory = savedUnit.stories.find((s: any) => s.id === staticStory.id);
                return savedStory ? { ...staticStory, isRead: savedStory.isRead, isUnlocked: savedStory.isUnlocked } : staticStory;
              })
            };
          }
          return staticUnit;
        });
        
        setState(prev => ({ ...prev, units: mergedUnits }));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }

    // Check for API Key (Only needed for TTS now)
    const envKey = process.env.API_KEY;
    if (envKey) {
       initGemini(envKey);
    } else {
       const userKey = localStorage.getItem('lexitale_api_key');
       if (userKey) {
         initGemini(userKey);
         setState(prev => ({ ...prev, userApiKey: userKey }));
       } else {
         // Optional: You could ask for key here if you want TTS to work immediately for everyone
         // For now, we'll let it fail silently or prompt on first TTS use if we wanted strictness
       }
    }
  }, []);

  // Save state on change
  useEffect(() => {
    localStorage.setItem('lexitale_state_v2', JSON.stringify({ units: state.units }));
  }, [state.units]);

  const handleSelectUnit = (unitId: number) => {
    setState(prev => ({ ...prev, currentView: 'unit', activeUnitId: unitId }));
  };

  const handleBackToDashboard = () => {
    setState(prev => ({ ...prev, currentView: 'dashboard', activeUnitId: null }));
  };

  const handleOpenStory = (story: Story) => {
    setState(prev => ({ ...prev, currentView: 'story', activeStoryId: story.id }));
  };

  const handleCompleteStory = () => {
    if (!state.activeUnitId || !state.activeStoryId) return;
    
    const updatedUnits = state.units.map(unit => {
      if (unit.id === state.activeUnitId) {
        const updatedStories = unit.stories.map(s => 
          s.id === state.activeStoryId ? { ...s, isRead: true } : s
        );
        
        // Progress Logic
        const readCount = updatedStories.filter(s => s.isRead).length;
        const totalStories = unit.stories.length;
        const progress = totalStories > 0 ? Math.round((readCount / totalStories) * 100) : 0;
        let status = unit.status;
        if (progress === 100) status = 'completed';

        return { ...unit, stories: updatedStories, progress, status };
      }
      return unit;
    });

    // Check if we need to unlock the next unit? 
    // For now, let's keep it simple: finish all stories -> unit complete -> next unit unlocks
    const currentUnit = updatedUnits.find(u => u.id === state.activeUnitId);
    if (currentUnit?.status === 'completed') {
       const nextId = state.activeUnitId + 1;
       const nextUnitIdx = updatedUnits.findIndex(u => u.id === nextId);
       if (nextUnitIdx !== -1 && updatedUnits[nextUnitIdx].status === 'locked') {
         updatedUnits[nextUnitIdx].status = 'active';
       }
    }

    setState(prev => ({ 
      ...prev, 
      units: updatedUnits, 
      currentView: 'unit', 
      activeStoryId: null 
    }));
  };

  const activeUnit = state.units.find(u => u.id === state.activeUnitId);
  const activeStory = activeUnit?.stories.find(s => s.id === state.activeStoryId);

  return (
    <div className="min-h-screen bg-surface">
      {state.currentView === 'dashboard' && (
        <Dashboard 
          units={state.units} 
          onSelectUnit={handleSelectUnit} 
        />
      )}

      {state.currentView === 'unit' && activeUnit && (
        <UnitView 
          unit={activeUnit} 
          onBack={handleBackToDashboard}
          onOpenStory={handleOpenStory}
        />
      )}

      {state.currentView === 'story' && activeStory && activeUnit && (
        <StoryView 
          story={activeStory}
          words={activeUnit.words}
          onBack={() => setState(prev => ({ ...prev, currentView: 'unit', activeStoryId: null }))}
          onComplete={handleCompleteStory}
        />
      )}
    </div>
  );
};

export default App;
