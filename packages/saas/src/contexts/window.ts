import { createContext } from 'react';
import type { Context } from 'react';

const WindowContext: Context<Window | null> = createContext<Window | null>(
  null,
);

export default WindowContext;
