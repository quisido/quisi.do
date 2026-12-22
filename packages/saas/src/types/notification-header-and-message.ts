import type Notification from './notification.js';

type NotificationHeaderAndMessage = Pick<Notification, 'Header' | 'Message'>;

export type { NotificationHeaderAndMessage as default };
