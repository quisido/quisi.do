import { type ReactElement } from 'react';

// eslint-disable-next-line es-x/no-nonstandard-intl-properties -- `Intl.NumberFormatOptions` is a standard TypeScript lib interface; es-x only models runtime `Intl` properties.
interface Props extends Intl.NumberFormatOptions {
  readonly children: number | string;
  readonly locale?: string | undefined;
}

const mapChildrenToNumber = (children: number | string): number => {
  if (typeof children === 'string') {
    return Number.parseFloat(children);
  }

  return children;
};

export default function NumberFormat({ children, locale, ...options }: Readonly<Props>): Readonly<ReactElement> {
  const numberFormat: Intl.NumberFormat = new Intl.NumberFormat(locale, options);

  return <>{numberFormat.format(mapChildrenToNumber(children))}</>;
}
