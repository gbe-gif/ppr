export enum PageId {
  HOME = 'home',
  SQUAD = 'squad',
  HQ = 'hq',
  SECURITY = 'security',
  RECORDS = 'records',
  ALIENS = 'aliens',
  GUIDE = 'guide'
}

export type Language = 'ko' | 'en' | 'ja';

export interface Persona {
  id: string;
  category: 'pink_white' | 'orange_purple' | 'gold_silver' | 'random_pool';
  name: string;
  personality: string;
  ability: string;
}

export interface Member {
  id: string;
  color: 'red' | 'blue' | 'yellow' | 'green' | 'black';
  name: string;
  realName: string;
  age: number;
  height: string;
  stats: string;
  appearance: string;
  scent: string;
  mbti: string;
  personality: string;
  background: string;
  salary: string;
  likes: string[];
  abilityName: string;
  abilityDesc: string;
  specialSkill: string;
  specialSkillName: string;
  room: string;
  image: string;
  specialForces: string;
  specialForcesDesc: string;
}

export interface Alien {
  id: string;
  name: string;
  subName?: string;
  koreanName: string;
  age: string;
  physicalAge: string;
  identity: string;
  appearance: string;
  stats: string;
  scent: string;
  mbti: string;
  personality: string;
  status: string;
  abilityName: string;
  abilityDesc: string;
  specialSkill: string;
  specialSkillName: string;
  image: string;
}
