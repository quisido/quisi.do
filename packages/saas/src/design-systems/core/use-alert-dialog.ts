import { useOverlay, usePreventScroll } from '@react-aria/overlays';
import { useRef } from 'react';
import type { HTMLAttributes, RefObject } from 'react';
import useId from './use-id.js';
import useModal from './use-modal.js';

interface Props {
  readonly onDismiss: () => void;
}

export interface AlertDialogState<T extends HTMLElement> {
  readonly descriptionId: string;
  readonly headingId: string;
  readonly labelledBy: string | undefined;
  readonly overlayProps: HTMLAttributes<HTMLElement>;
  readonly ref: RefObject<T | null>;
  readonly underlayProps: HTMLAttributes<HTMLElement>;
}

export default function useAlertDialog<T extends HTMLElement>({
  onDismiss,
}: Props): AlertDialogState<T> {
  const descriptionId: string = useId();
  const headingId: string = useId();
  usePreventScroll();
  const ref: RefObject<T | null> = useRef(null);

  const { overlayProps, underlayProps } = useOverlay(
    {
      isDismissable: false,
      isKeyboardDismissDisabled: false,
      isOpen: true,
      onClose: onDismiss,
      shouldCloseOnBlur: false,
    },
    ref,
  );

  useModal(ref);

  return {
    descriptionId,
    headingId,
    labelledBy: headingId,
    overlayProps,
    ref,
    underlayProps,
  };
}
