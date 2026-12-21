import type { ARIARole } from 'aria-query';

export type DesignSystemRole =
  | Exclude<ARIARole, 'img'>
  | 'comment'
  | 'image'
  | 'mark'
  | 'sectionfooter'
  | 'sectionheader'
  | 'suggestion';
