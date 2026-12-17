import type { ReactElement, ReactNode } from 'react';
import { FocusScope } from 'react-aria';
import type {
  AlertDialogProps,
  AlertDialogType,
} from '../core/alert-dialog-props.js';
import type { AlertDialogState } from '../core/use-alert-dialog.js';
import useAlertDialog from '../core/use-alert-dialog.js';
import classes from './alert-dialog.module.scss';
import Heading from './heading.js';

interface MessageProps {
  readonly children: ReactNode;
  readonly descriptionId: string;
  readonly heading: ReactNode;
  readonly headingId: string;
  readonly icon: ReactNode | undefined;
  readonly type: AlertDialogType;
}

const toIcon = (type: AlertDialogType): string => {
  switch (type) {
    case 'error':
      return '⛔️';
    case 'info':
      return 'ℹ️';
    case 'success':
      return '✅';
    case 'warning':
      return '⚠️';
  }
};

const Confetti = (): ReactElement => (
  <div aria-hidden="true" className={classes['confetti']}>
    <span />
    <span />
    <span />
    <span />
  </div>
);

const Message = ({
  children,
  descriptionId,
  heading,
  headingId,
  icon,
  type,
}: MessageProps): ReactElement => (
  <div className={classes['message']}>
    <span className={classes['icon']} data-type={type}>
      <span className={classes['icon-content']}>{icon ?? toIcon(type)}</span>
    </span>
    <Heading className={classes['heading']} id={headingId}>
      {heading}
    </Heading>
    <div className={classes['description']} id={descriptionId}>
      {children}
    </div>
  </div>
);

const DismissButton = ({
  onClick,
}: Readonly<{ onClick: VoidFunction }>): ReactElement => (
  <button
    aria-label="Dismiss"
    className={classes['dismiss-button']}
    onClick={(): void => {
      onClick();
    }}
    type="button"
  >
    Got it
  </button>
);

export default function AlertDialog({
  children,
  heading,
  icon,
  onDismiss,
  type = 'info',
}: AlertDialogProps): ReactElement {
  const state: AlertDialogState<HTMLDivElement> =
    useAlertDialog<HTMLDivElement>({ onDismiss });
  const {
    descriptionId,
    headingId,
    labelledBy,
    overlayProps,
    ref,
    underlayProps,
  } = state;

  return (
    <>
      <div {...underlayProps} className={classes['underlay']} />
      <div
        {...overlayProps}
        aria-describedby={descriptionId}
        aria-labelledby={labelledBy}
        aria-modal
        className={classes['alert-dialog']}
        ref={ref}
        role="alertdialog"
      >
        <FocusScope autoFocus contain restoreFocus>
          <Confetti />
          <Message
            descriptionId={descriptionId}
            heading={heading}
            headingId={headingId}
            icon={icon}
            type={type}
          >
            {children}
          </Message>
          <DismissButton onClick={onDismiss} />
          <span aria-hidden="true" className={classes['squiggle']} />
        </FocusScope>
      </div>
    </>
  );
}
