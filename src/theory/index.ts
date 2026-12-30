import type { Theory } from '../types';
import { t1Claude } from './t1Claude';
import { t2Modi } from './t2Modi';
import { t3Browser } from './t3Browser';
import { t4ClaudeCode } from './t4ClaudeCode';

/** In ordine di lettura: si leggono una dopo l’altra, prima del pre-corso */
export const theory: Theory[] = [t1Claude, t2Modi, t3Browser, t4ClaudeCode];
