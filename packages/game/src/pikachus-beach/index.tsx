// eslint-disable-next-line import-x/no-unused-modules -- Entry file
import { createRoot } from 'react-dom/client';
import { PikachusBeach } from './game/pikachus-beach.js';

const ROOT: Readonly<HTMLElement> | null = window.document.getElementById('root');

if (ROOT !== null) {
  createRoot(ROOT).render(<PikachusBeach />);
}
