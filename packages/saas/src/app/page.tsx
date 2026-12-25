import type { PropsWithChildren, ReactElement } from 'react';
import { Document, Link, Main } from '../components/design-system.js';
import Authentication from './header-authentication.js';
import classes from './page.module.scss';

const YEAR: number = new Date().getFullYear();

export default function Page({ children }: Readonly<PropsWithChildren>): ReactElement {
  return (
    <Document
      banner={
        <div className={classes['banner']}>
          <Link href="/">quisi.do</Link>
          <div>
            <Authentication />
          </div>
        </div>
      }
      contentInfo={<span>&copy; {YEAR} quisi.do</span>}
    >
      <Main>{children}</Main>
    </Document>
  );
}
