// Loads one tool per page (code-split), so each resource page ships only its own code.
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

import type { ToolKey, ToolProps } from './types';

const Loading = () => <div className="card h-96 animate-pulse bg-surface-2" aria-busy="true" />;

export const toolComponents: Record<ToolKey, ComponentType<ToolProps>> = {
  'english-irregular-verbs': dynamic(() => import('./english-irregular-verbs'), { loading: Loading }),
  'french-conjugation': dynamic(() => import('./french-conjugation'), { loading: Loading }),
  'english-tenses': dynamic(() => import('./english-tenses'), { loading: Loading }),
  'daily-vocabulary': dynamic(() => import('./daily-vocabulary'), { loading: Loading }),
  'sentence-builder': dynamic(() => import('./sentence-builder'), { loading: Loading }),
  listening: dynamic(() => import('./listening'), { loading: Loading }),
  pronunciation: dynamic(() => import('./pronunciation'), { loading: Loading }),
  'english-grammar': dynamic(() => import('./english-grammar'), { loading: Loading }),
  'french-grammar': dynamic(() => import('./french-grammar'), { loading: Loading }),
  'level-quiz': dynamic(() => import('./level-quiz'), { loading: Loading }),
};
