export interface PackageJson {
  readonly bin?: Readonly<Record<string, string>> | string;
  readonly dependencies?: Readonly<Record<string, string>>;
  readonly devDependencies?: Readonly<Record<string, string>>;
  readonly funding?: unknown;
  readonly name: string;
  readonly overrides?: Readonly<Record<string, Readonly<Record<string, string>>>>;
  readonly private?: boolean;
  readonly scripts?: Record<string, string>;
  readonly version: string;
}
