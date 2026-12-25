import { HEADERS_INIT } from '../constants/headers-init.js';

export class CspHeaders extends Headers {
  public constructor(headers: Readonly<Record<string, string>> | undefined = {}) {
    super({ ...HEADERS_INIT, ...headers });
  }
}
