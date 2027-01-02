import type { ReactElement } from 'react';
import type { RegionProps } from '../core/region-props.js';
import useRegion from '../core/use-region.js';
import Heading from './heading.js';
import classes from './region.module.scss';

export default function Region({ children, heading }: RegionProps): ReactElement {
  const { headingId, labelledBy } = useRegion();

  return (
    <section aria-labelledby={labelledBy} className={classes['region']} role="region">
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['checker']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']}>
        <i />
        <i />
        <i />
      </span>
      <header className={classes['header']}>
        <span aria-hidden="true" className={classes['eyebrow']} style={{ userSelect: 'none' }}>
          ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â
        </span>
        <Heading id={headingId}>{heading}</Heading>
      </header>
      <div className={classes['content']}>{children}</div>
    </section>
  );
}
