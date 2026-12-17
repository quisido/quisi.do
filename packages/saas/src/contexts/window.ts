import type { Context } from 'react';
import { createContext } from 'react';

const WindowContext: Context<Window | null> = createContext<Window | null>(
  null,
);

export default WindowContext;
