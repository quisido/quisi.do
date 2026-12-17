import type { BrowserAgent } from '@newrelic/browser-agent/src/loaders/browser-agent.js';
import type { Context } from 'react';
import { createContext } from 'react';

export const BrowserAgentContext: Context<BrowserAgent | null> =
  createContext<BrowserAgent | null>(null);
