import type { Dictionary } from '../types';
import { common } from './common';
import { home } from './home';
import { learn } from './learn';
import { legal } from './legal';
import { pages } from './pages';
export const ar: Dictionary = { ...common, home, pages, legal, learn };
