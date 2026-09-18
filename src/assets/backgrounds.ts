import type { BackgroundKey } from '../scenario/types';
import officeAsa from './game/backgrounds/office_asa.jpg';
import officeYu from './game/backgrounds/office_yu.jpg';
import erebeTa from './game/backgrounds/erebe-ta.jpg';

export const BACKGROUNDS: Record<BackgroundKey, string> = {
  office_asa: officeAsa,
  office_yu: officeYu,
  'erebe-ta': erebeTa,
};
