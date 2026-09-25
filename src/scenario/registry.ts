import type { Episode } from './types';
import { episode1_1 } from './phase1/1-1';
import { episode1_2 } from './phase1/1-2';
import { episode1_3 } from './phase1/1-3';
import { episode1_4 } from './phase1/1-4';
import { episode1_5 } from './phase1/1-5';
import { episode2_1 } from './phase2/2-1';
import { episode2_2 } from './phase2/2-2';
import { episode2_3 } from './phase2/2-3';
import { episode2_4 } from './phase2/2-4';
import { episode2_5 } from './phase2/2-5';
import { episode2_6 } from './phase2/2-6';
import { episode3_1 } from './phase3/3-1';
import { episode3_2 } from './phase3/3-2';
import { episode3_3 } from './phase3/3-3';
import { episode3_4 } from './phase3/3-4';
import { episode3_5 } from './phase3/3-5';
import { episode4_1 } from './phase4/4-1';
import { episode4_2 } from './phase4/4-2';
import { episode4_3 } from './phase4/4-3';
import { episode4_4 } from './phase4/4-4';
import { episode4_5 } from './phase4/4-5';
import { episode5_1 } from './phase5/5-1';
import { episode5_2 } from './phase5/5-2';
import { episode5_3 } from './phase5/5-3';
import { episode5_4 } from './phase5/5-4';
import { episode5_5 } from './phase5/5-5';
import { episode5_6 } from './phase5/5-6';
import { episode6_1 } from './phase6/6-1';

export const EPISODES: Record<string, Episode> = {
  '1-1': episode1_1,
  '1-2': episode1_2,
  '1-3': episode1_3,
  '1-4': episode1_4,
  '1-5': episode1_5,
  '2-1': episode2_1,
  '2-2': episode2_2,
  '2-3': episode2_3,
  '2-4': episode2_4,
  '2-5': episode2_5,
  '2-6': episode2_6,
  '3-1': episode3_1,
  '3-2': episode3_2,
  '3-3': episode3_3,
  '3-4': episode3_4,
  '3-5': episode3_5,
  '4-1': episode4_1,
  '4-2': episode4_2,
  '4-3': episode4_3,
  '4-4': episode4_4,
  '4-5': episode4_5,
  '5-1': episode5_1,
  '5-2': episode5_2,
  '5-3': episode5_3,
  '5-4': episode5_4,
  '5-5': episode5_5,
  '5-6': episode5_6,
  '6-1': episode6_1,
};
