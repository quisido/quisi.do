import type { Context } from 'react';
import { createContext } from 'react';

export const LocalStorageWindowContext: Context<Window | null> =
  createContext<Window | null>(null);
