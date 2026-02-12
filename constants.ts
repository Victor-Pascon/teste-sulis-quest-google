import { Reward, TaskType } from './types';

export const APP_NAME = "Sulis Quest";

// Simulating the Lego 3D characters
export const REWARDS: Reward[] = [
  {
    id: 'r1',
    name: 'Leon K.',
    gameOrigin: 'Resident Evil',
    cost: 10,
    imageUrl: 'https://picsum.photos/seed/leon/400/400',
    description: 'A survivor of the Raccoon City incident.'
  },
  {
    id: 'r2',
    name: 'Sans',
    gameOrigin: 'Undertale',
    cost: 20,
    imageUrl: 'https://picsum.photos/seed/sans/400/400',
    description: 'A skeleton who loves bad puns and ketchup.'
  },
  {
    id: 'r3',
    name: 'Master Chief',
    gameOrigin: 'Halo',
    cost: 30,
    imageUrl: 'https://picsum.photos/seed/halo/400/400',
    description: 'Spartan-117, humanity\'s best defender.'
  },
  {
    id: 'r4',
    name: 'Cloud S.',
    gameOrigin: 'Final Fantasy VII',
    cost: 40,
    imageUrl: 'https://picsum.photos/seed/cloud/400/400',
    description: 'Former SOLDIER with a massive sword.'
  },
  {
    id: 'r5',
    name: 'Mario',
    gameOrigin: 'Super Mario',
    cost: 50,
    imageUrl: 'https://picsum.photos/seed/mario/400/400',
    description: 'The hero of the Mushroom Kingdom.'
  },
  {
    id: 'r6',
    name: 'Link',
    gameOrigin: 'Zelda',
    cost: 60,
    imageUrl: 'https://picsum.photos/seed/link/400/400',
    description: 'The Hero of Time wielding the Master Sword.'
  },
  {
    id: 'r7',
    name: 'Kratos',
    gameOrigin: 'God of War',
    cost: 70,
    imageUrl: 'https://picsum.photos/seed/kratos/400/400',
    description: 'The Ghost of Sparta.'
  },
  {
    id: 'r8',
    name: 'Lara Croft',
    gameOrigin: 'Tomb Raider',
    cost: 80,
    imageUrl: 'https://picsum.photos/seed/lara/400/400',
    description: 'Fearless archaeologist and adventurer.'
  },
  {
    id: 'r9',
    name: 'Geralt',
    gameOrigin: 'The Witcher',
    cost: 90,
    imageUrl: 'https://picsum.photos/seed/geralt/400/400',
    description: 'The White Wolf, a monster hunter.'
  },
  {
    id: 'r10',
    name: 'Pikachu',
    gameOrigin: 'Pokemon',
    cost: 100,
    imageUrl: 'https://picsum.photos/seed/pikachu/400/400',
    description: 'Electric mouse pokemon.'
  }
];

export const COIN_REWARDS: Record<TaskType, number> = {
  [TaskType.DAILY]: 1,
  [TaskType.WEEKLY]: 3,
  [TaskType.MONTHLY]: 5,
};
