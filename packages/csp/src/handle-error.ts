import { type Handler } from '@quisido/worker';

export function handleError(this: Handler, err: Readonly<Error>): void {
  this.console.error(err.message, err.cause, err.stack);
}
