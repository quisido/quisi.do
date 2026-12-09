import random from '../../lib/random.js';

export function randomString(
  minLength: number,
  maxLength: number,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-',
): string {
  let result = '';
  for (let i = 0; i < random(minLength, maxLength); i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}
