import { Language, Member } from '../types';
import { MEMBERS } from '../constants';
import { MEMBERS_EN } from './members_en';
import { MEMBERS_JA } from './members_ja';

export const getMembers = (lang: Language): Member[] => {
  switch (lang) {
    case 'en':
      return MEMBERS_EN;
    case 'ja':
      return MEMBERS_JA;
    case 'ko':
    default:
      return MEMBERS;
  }
};
