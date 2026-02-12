export enum TaskType {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  MONTHLY = 'MONTHLY',
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  type: TaskType;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
}

export interface Reward {
  id: string;
  name: string;
  gameOrigin: string;
  cost: number;
  imageUrl: string;
  description: string;
}

export interface UserState {
  coins: number;
  unlockedRewardIds: string[];
}

export type ViewState = 'TASKS' | 'REWARDS' | 'PROFILE';
