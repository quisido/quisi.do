import { type ReactElement } from 'react';
import { FocusScope } from 'react-aria';
import { type DialogProps } from '../core/dialog-props.js';
import useDialog from '../core/use-dialog.js';
import classes from './dialog.module.scss';
import Heading from './heading.js';
import Paragraph from './paragraph.js';

const ArtWork = (): ReactElement => (
  <div aria-hidden="true" className={classes['artwork']}>
    <span className={classes['sun']} />
    <span className={classes['triangle']} />
    <span className={classes['orbit']} />
    <span className={classes['confetti']} />
    <span className={classes['squiggle']} />
  </div>
);

const getNonModalOpen = (modal: boolean): true | undefined => {
  if (modal) {
    return undefined;
  }

  return true;
};

export default function Dialog({
  children,
  description,
  heading,
  labelledBy: labelledByProp,
  modal = false,
  onDismiss,
}: DialogProps): ReactElement {
  const { descriptionId, handleDismiss, headingId, labelledBy, ref } =
    useDialog({ labelledBy: labelledByProp, modal, onDismiss });

  return (
    <dialog
      aria-describedby={descriptionId}
      aria-labelledby={labelledBy}
      aria-modal={modal}
      className={classes['dialog']}
      open={getNonModalOpen(modal)}
      ref={ref}
    >
      <FocusScope autoFocus={modal} contain={modal} restoreFocus>
        <ArtWork />
        <div className={classes['content']}>
          <span aria-hidden="true" className={classes['eyebrow']}>
            Open channel
          </span>
          <Heading className={classes['heading']} id={headingId}>
            {heading}
          </Heading>
          <div className={classes['body']}>{children}</div>
          <Paragraph className={classes['description']} id={descriptionId}>
            {description}
          </Paragraph>
        </div>
        <button
          className={classes['close-button']}
          onClick={handleDismiss}
          type="button"
        >
          <span aria-hidden="true">×</span>
          <span>Close</span>
        </button>
      </FocusScope>
    </dialog>
  );
}
