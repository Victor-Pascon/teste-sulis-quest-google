import React, { useState, useEffect } from 'react';
import { Task, UserState, ViewState, TaskType } from './types';
import { REWARDS, COIN_REWARDS } from './constants';
import * as storage from './services/storageService';
import { TasksView } from './components/TasksView';
import { RewardsView } from './components/RewardsView';
import { AddTaskModal } from './components/AddTaskModal';
import { LoginView } from './components/LoginView';
import { HomeIcon, TrophyIcon, PlusIcon, CoinsIcon } from './components/Icons';

function App() {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // App State
  const [currentView, setCurrentView] = useState<ViewState>('TASKS');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<UserState>({ coins: 0, unlockedRewardIds: [] });
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Initial Load
  useEffect(() => {
    // Check for session
    const session = localStorage.getItem('sulis_session');
    if (session) {
      setIsAuthenticated(true);
    }

    // Load data
    setTasks(storage.getTasks());
    setUser(storage.getUserState());
  }, []);

  // Handlers
  const handleLogin = () => {
    localStorage.setItem('sulis_session', 'true');
    setIsAuthenticated(true);
  };

  const handleAddTask = (title: string, description: string, type: TaskType) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      type,
      completed: false,
      createdAt: Date.now(),
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    storage.saveTasks(updatedTasks);
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter(t => t.id !== taskId);
    setTasks(updatedTasks);
    storage.saveTasks(updatedTasks);
  };

  const handleCompleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.completed) return;

    // 1. Mark task completed
    const updatedTasks = tasks.map(t => 
      t.id === taskId ? { ...t, completed: true, completedAt: Date.now() } : t
    );
    setTasks(updatedTasks);
    storage.saveTasks(updatedTasks);

    // 2. Add Coins
    const coinGain = COIN_REWARDS[task.type];
    const newCoins = user.coins + coinGain;
    
    // 3. Check for unlocks
    const currentlyUnlocked = new Set(user.unlockedRewardIds);
    const newUnlocks = REWARDS.filter(r => r.cost <= newCoins && !currentlyUnlocked.has(r.id));
    const newUnlockedIds = [...user.unlockedRewardIds, ...newUnlocks.map(r => r.id)];

    // 4. Update User State
    const newUserState = {
      coins: newCoins,
      unlockedRewardIds: newUnlockedIds,
    };
    setUser(newUserState);
    storage.saveUserState(newUserState);

    // 5. FX
    triggerConfetti();
    if (newUnlocks.length > 0) {
      alert(`🎉 New Character Unlocked: ${newUnlocks[0].name}!`);
    }
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000); // Simple timeout for demo
  };

  // Render Logic
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-violet-500/30 overflow-hidden relative">
        {/* Background Ambience */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-violet-900/10 blur-[120px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[120px]" />
        </div>
        <LoginView onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-violet-500/30">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/20 blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 glass-panel border-b-0 border-slate-800">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold font-display shadow-lg shadow-violet-900/50">
              S
            </div>
            <span className="text-lg font-display font-bold tracking-tight text-white">Sulis Quest</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-700/50">
            <CoinsIcon className="w-4 h-4 text-yellow-500 drop-shadow-md" />
            <span className="font-mono font-bold text-yellow-400">{user.coins}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col">
        {currentView === 'TASKS' && (
          <TasksView 
            tasks={tasks} 
            onComplete={handleCompleteTask} 
            onDelete={handleDeleteTask} 
          />
        )}
        {currentView === 'REWARDS' && (
          <RewardsView userState={user} />
        )}
      </main>

      {/* Floating Action Button (Only on Tasks view) */}
      {currentView === 'TASKS' && (
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="fixed bottom-24 right-6 z-30 w-14 h-14 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-full shadow-2xl shadow-violet-900/50 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <PlusIcon className="w-8 h-8" />
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 glass-panel border-t border-slate-800 pb-safe">
        <div className="max-w-md mx-auto h-16 flex items-center justify-around px-6">
          <button
            onClick={() => setCurrentView('TASKS')}
            className={`flex flex-col items-center gap-1 transition-colors duration-300 ${
              currentView === 'TASKS' ? 'text-violet-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <HomeIcon className={`w-6 h-6 transition-transform ${currentView === 'TASKS' ? 'scale-110' : ''}`} />
            <span className="text-[10px] font-medium tracking-wide">Missions</span>
          </button>
          
          <button
            onClick={() => setCurrentView('REWARDS')}
            className={`flex flex-col items-center gap-1 transition-colors duration-300 ${
              currentView === 'REWARDS' ? 'text-violet-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrophyIcon className={`w-6 h-6 transition-transform ${currentView === 'REWARDS' ? 'scale-110' : ''}`} />
            <span className="text-[10px] font-medium tracking-wide">Rewards</span>
          </button>
        </div>
      </nav>

      {/* Modals & Overlays */}
      <AddTaskModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddTask} 
      />

      {/* Confetti Overlay Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-violet-500/10 mix-blend-overlay animate-pulse" />
          <div className="text-6xl animate-bounce">✨ 🪙 ✨</div>
        </div>
      )}

    </div>
  );
}

export default App;
