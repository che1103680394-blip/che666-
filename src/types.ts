/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AvatarConfig {
  expression: 'happy' | 'cool' | 'wink' | 'thinking' | 'chill';
  jacketColor: string;
  bgColor: string;
  hasGlasses: boolean;
  glassesColor: string;
  hairType: 'short-curly' | 'bangs' | 'classic' | 'beanie';
  hairColor: string;
  accessory: 'none' | 'headphones' | 'blush' | 'starcandy';
}

export interface CardData {
  name: string;
  major: string;
  job: string;
  birthday: string;
  hometown: string;
  idNo: string;
  school: string;
  officialVibe: string;
  avatar: AvatarConfig;
}

export interface GuestCard {
  id: string;
  name: string;
  major: string;
  job: string;
  avatar: AvatarConfig;
  dateCreated: string;
}
