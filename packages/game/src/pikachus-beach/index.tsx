// eslint-disable-next-line import-x/no-unused-modules -- Entry file
import { assert } from 'quactory/assert';
import { PikachusBeach } from './game/pikachus-beach.js';

const CANVAS: Readonly<HTMLCanvasElement> | null = window.document.getElementsByTagName('canvas').item(0);
assert(CANVAS !== null, 'Canvas element must exist');

render(CANVAS, <PikachusBeach />);
