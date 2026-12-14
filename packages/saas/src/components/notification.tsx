import type { ReactElement, ReactNode } from 'react';
import type { NotificationProps } from '../contexts/notifications.js';
import { Dialog } from './design-system.js';

export default function Notification({
  description,
  Header,
  icon,
  Message,
  onDismiss,
  // type,
}: NotificationProps): ReactElement {
  const heading: ReactNode = Header === undefined ? 'Notification' : <Header />;

  return (
    <Dialog description={description} heading={heading} onDismiss={onDismiss}>
      {icon}
      <span style={{ fontSize: '0.8em' }}>
        <Message />
      </span>
    </Dialog>
  );
}
