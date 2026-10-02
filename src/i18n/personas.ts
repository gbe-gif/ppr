import { Language, Persona } from '../types';
import { PERSONAS } from '../constants';
import { PERSONAS_EN } from './personas_en';
import { PERSONAS_JA } from './personas_ja';

export const getPersonas = (lang: Language): Persona[] => {
  switch (lang) {
    case 'en':
      return PERSONAS_EN;
    case 'ja':
      return PERSONAS_JA;
    case 'ko':
    default:
      return PERSONAS;
  }
};
