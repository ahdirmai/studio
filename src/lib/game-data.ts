import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export interface Character {
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  stats: {
    health: number;
    mana: number;
    attack: number;
  };
  avatar: ImagePlaceholder | undefined;
}

export interface Item {
  id: string;
  name: string;
  type: 'Weapon' | 'Armor' | 'Shield' | 'Potion';
  image: ImagePlaceholder | undefined;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  challenge: {
    prompt: string;
    starterCode: string;
    solution: string;
  };
  xpReward: number;
}

export const characterData: Character = {
  name: 'PlayerOne',
  level: 1,
  xp: 30,
  xpToNextLevel: 100,
  stats: {
    health: 100,
    mana: 50,
    attack: 10,
  },
  avatar: PlaceHolderImages.find(p => p.id === 'character-avatar'),
};

export const inventoryData: (Item | null)[] = [
  {
    id: 'item-1',
    name: 'Pixel Sword',
    type: 'Weapon',
    image: PlaceHolderImages.find(p => p.id === 'item-sword'),
  },
  {
    id: 'item-2',
    name: 'Wooden Shield',
    type: 'Shield',
    image: PlaceHolderImages.find(p => p.id === 'item-shield'),
  },
  {
    id: 'item-3',
    name: 'Leather Armor',
    type: 'Armor',
    image: PlaceHolderImages.find(p => p.id === 'item-armor'),
  },
  null, null, null, null, null,
  null, null, null, null, null,
  null, null, null
];

export const questData: Quest[] = [
  {
    id: 'quest-1',
    title: 'The Mysterious Variable',
    description: 'A village elder needs your help! He has a magic scroll that requires a secret word to be stored. Learn to use variables to help him.',
    challenge: {
      prompt: 'Declare a variable named `secretWord` and assign it the value "magic".',
      starterCode: '// Your code goes here\n',
      solution: 'let secretWord = "magic";',
    },
    xpReward: 50,
  },
  {
    id: 'quest-2',
    title: 'The Loop of Repetition',
    description: 'A blacksmith is tired of forging swords one by one. He needs you to create a spell (a loop) to forge 5 swords automatically.',
    challenge: {
      prompt: 'Write a `for` loop that runs 5 times. Inside the loop, call the function `forgeSword()`.',
      starterCode: 'function forgeSword() {\n  console.log("Forging a sword!");\n}\n\n// Your loop here',
      solution: 'for (let i = 0; i < 5; i++) {\n  forgeSword();\n}',
    },
    xpReward: 75,
  },
];
