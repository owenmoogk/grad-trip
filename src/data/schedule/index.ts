import type { TripPath } from '../types';
import { CHINA_SCHEDULE } from './china';
import { INDO_CHINA_SCHEDULE } from './indoChina';
import { SE_ASIA_SCHEDULE } from './seAsia';
import type { ScheduleDay } from './types';

export type { RowKind, RowStatus, ScheduleDay, ScheduleRow } from './types';

export const SCHEDULES: Record<TripPath, ScheduleDay[]> = {
  indo_china: INDO_CHINA_SCHEDULE,
  china: CHINA_SCHEDULE,
  se_asia: SE_ASIA_SCHEDULE,
};
