import { Task, UserState } from '../types';

const TASKS_KEY = 'sulis_tasks_v1';
const USER_KEY = 'sulis_user_v1';

const DEFAULT_USER: UserState = {
  coins: 0,
  unlockedRewardIds: [],
};

export const getTasks = (): Task[] => {
  try {
    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to load tasks", e);
    return [];
  }
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};

export const getUserState = (): UserState => {
  try {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : DEFAULT_USER;
  } catch (e) {
    console.error("Failed to load user", e);
    return DEFAULT_USER;
  }
};

export const saveUserState = (user: UserState) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};
