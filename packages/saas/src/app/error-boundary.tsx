import { addReactError } from '@datadog/browser-rum-react';
import type { ErrorInfo, ReactElement, ReactNode } from 'react';
import { Component } from 'react';
import validateString from '../utils/validate-string.js';
import styles from './error-boundary.module.scss';

const CLASS_NAME: string = validateString(styles['error-boundary']);

interface Props {
  readonly children: ReactNode;
}

interface State {
  readonly error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public static getDerivedStateFromError(error: Error): Pick<State, 'error'> {
    return { error };
  }

  public constructor(props: Props) {
    super(props);

    this.state = { error: null };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    addReactError(error, errorInfo);
  }

  public override render(): ReactElement {
    const { error } = this.state;

    if (error) {
      return (
        <div className={CLASS_NAME}>
          <h1>Something went wrong.</h1>
          <p>{error.message}</p>
        </div>
      );
    }

    return <>{this.props.children}</>;
  }
}
