import React from 'react';
import { Reward, UserState } from '../types';
import { REWARDS } from '../constants';
import { LockIcon } from './Icons';

interface Props {
  userState: UserState;
}

export const RewardsView: React.FC<Props> = ({ userState }) => {
  // Calculate progress to next reward
  const nextReward = REWARDS.find(r => !userState.unlockedRewardIds.includes(r.id));
  const progress = nextReward 
    ? Math.min(100, (userState.coins / nextReward.cost) * 100)
    : 100;

  return (
    <div className="pb-24 px-4 pt-6 max-w-4xl mx-auto w-full">
      
      {/* Header Stats */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-display font-bold text-white mb-2">Collection</h2>
        <p className="text-slate-400 text-sm">Collect Sulis to unlock 3D Lego Characters</p>
        
        {nextReward ? (
           <div className="mt-6 max-w-md mx-auto">
             <div className="flex justify-between text-xs text-slate-300 mb-2 font-mono">
               <span>Current: {userState.coins} Sulis</span>
               <span>Next Unlock: {nextReward.cost} Sulis</span>
             </div>
             <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
               <div 
                 className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-all duration-1000 ease-out"
                 style={{ width: `${progress}%` }}
               />
             </div>
           </div>
        ) : (
          <div className="mt-6 inline-block px-4 py-2 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-500/30 rounded-lg text-yellow-400 text-sm font-bold">
            🏆 All Rewards Unlocked!
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {REWARDS.map((reward) => {
          const isUnlocked = userState.unlockedRewardIds.includes(reward.id);
          const isNext = !isUnlocked && nextReward?.id === reward.id;

          return (
            <div 
              key={reward.id}
              className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 group ${
                isUnlocked 
                  ? 'border-violet-500/50 shadow-lg shadow-violet-900/20' 
                  : isNext 
                    ? 'border-slate-600 ring-2 ring-violet-500/20'
                    : 'border-slate-800 opacity-60 grayscale'
              }`}
            >
              {/* Background Image */}
              <img 
                src={reward.imageUrl} 
                alt={reward.name}
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  isUnlocked ? 'group-hover:scale-110' : 'blur-[2px]'
                }`}
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4">
                {isUnlocked ? (
                  <>
                    <span className="text-xs text-violet-300 font-bold tracking-wider mb-1 uppercase">{reward.gameOrigin}</span>
                    <h3 className="text-white font-display font-bold leading-tight">{reward.name}</h3>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center mb-2 border border-white/10">
                      <LockIcon className="w-6 h-6" />
                    </div>
                    <span className="font-mono font-bold text-lg">{reward.cost} <span className="text-xs">Sulis</span></span>
                  </div>
                )}
              </div>

              {/* Shine effect for unlocked */}
              {isUnlocked && (
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
