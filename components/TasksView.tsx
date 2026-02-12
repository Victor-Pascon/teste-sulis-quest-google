import React, { useState } from 'react';
import { Task, TaskType } from '../types';
import { COIN_REWARDS } from '../constants';
import { CheckIcon, TrashIcon, CoinsIcon } from './Icons';

interface Props {
  tasks: Task[];
  onComplete: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

export const TasksView: React.FC<Props> = ({ tasks, onComplete, onDelete }) => {
  const [activeTab, setActiveTab] = useState<TaskType>(TaskType.DAILY);

  const filteredTasks = tasks.filter(t => t.type === activeTab);
  
  // Sort: Incomplete first, then by creation date
  const sortedTasks = filteredTasks.sort((a, b) => {
    if (a.completed === b.completed) {
      return b.createdAt - a.createdAt;
    }
    return a.completed ? 1 : -1;
  });

  return (
    <div className="pb-24 px-4 pt-4 max-w-2xl mx-auto w-full">
      {/* Tabs */}
      <div className="flex p-1 bg-slate-900/80 backdrop-blur-md rounded-2xl mb-6 sticky top-20 z-10 border border-slate-800">
        {(Object.values(TaskType) as TaskType[]).map((type) => (
          <button
            key={type}
            onClick={() => setActiveTab(type)}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${
              activeTab === type
                ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {sortedTasks.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <div className="mb-4 text-6xl">📝</div>
            <p className="text-slate-400 font-display">No {activeTab.toLowerCase()} missions active.</p>
            <p className="text-slate-600 text-sm mt-2">Create one to start earning Sulis.</p>
          </div>
        ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                task.completed
                  ? 'bg-slate-900/50 border-slate-800 opacity-60'
                  : 'bg-slate-800/40 border-slate-700 hover:border-violet-500/50 hover:bg-slate-800/80'
              }`}
            >
              <div className="p-4 flex items-center gap-4">
                <button
                  onClick={() => !task.completed && onComplete(task.id)}
                  disabled={task.completed}
                  className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    task.completed
                      ? 'bg-green-500/20 border-green-500 text-green-500'
                      : 'border-slate-500 text-transparent hover:border-violet-400'
                  }`}
                >
                  <CheckIcon className="w-5 h-5" />
                </button>

                <div className="flex-1 min-w-0">
                  <h3 className={`font-semibold truncate transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-slate-100'}`}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className="text-xs text-slate-400 truncate mt-0.5">{task.description}</p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {!task.completed && (
                    <div className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-1.5">
                      <CoinsIcon className="w-3.5 h-3.5 text-yellow-500" />
                      <span className="text-xs font-bold text-yellow-500">+{COIN_REWARDS[task.type]}</span>
                    </div>
                  )}
                  
                  <button 
                    onClick={() => onDelete(task.id)}
                    className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Progress bar effect for completed */}
              {task.completed && (
                <div className="absolute bottom-0 left-0 h-1 bg-green-500/50 w-full" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
