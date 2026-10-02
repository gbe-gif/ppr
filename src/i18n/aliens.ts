import { Language, Alien } from '../types';
import { ALIENS } from '../constants';
import { ALIENS_EN } from './aliens_en';
import { ALIENS_JA } from './aliens_ja';

export const getAliens = (lang: Language): Alien[] => {
  switch (lang) {
    case 'en':
      return ALIENS_EN;
    case 'ja':
      return ALIENS_JA;
    case 'ko':
    default:
      return ALIENS;
  }
};
