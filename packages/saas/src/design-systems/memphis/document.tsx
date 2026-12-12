import { type ReactElement } from 'react';
import { type DocumentProps } from '../core/document-props.js';
import { useDocument } from '../core/index.js';
import Banner from './banner.js';
import ContentInfo from './content-info.js';
import classes from './document.module.scss';

export default function Document({
  banner,
  children,
  contentInfo,
  tabbable = false,
}: DocumentProps): ReactElement {
  const { tabIndex } = useDocument({ tabbable });

  return (
    <div className={classes['document']} role="document" tabIndex={tabIndex}>
      <div aria-hidden="true" className={classes['sunburst']} />
      <div aria-hidden="true" className={classes['checker']} />
      <div aria-hidden="true" className={classes['orbit']} />
      <div aria-hidden="true" className={classes['zigzag']} />
      <div aria-hidden="true" className={classes['confetti']} />
      {banner !== undefined && <Banner>{banner}</Banner>}
      <div className={classes['reading-plane']}>
        <span aria-hidden="true" className={classes['binding']} />
        <div className={classes['content']}>{children}</div>
        <span aria-hidden="true" className={classes['page-mark']} />
      </div>
      {contentInfo !== undefined && <ContentInfo>{contentInfo}</ContentInfo>}
    </div>
  );
}
