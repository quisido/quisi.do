import type { ComponentType, PropsWithChildren, ReactElement } from 'react';
import { Fragment } from 'react';
import reduceWrappersToWrapper from './utils/reduce-wrappers-to-wrapper.js';

export default function withWrappers(
  ...Wrappers: ReadonlyArray<ComponentType<Required<PropsWithChildren>>>
): <Props>(Component: ComponentType<Props>) => ComponentType<Props> {
  const Wrapper: ComponentType<Required<PropsWithChildren>> = Wrappers.reduce(
    reduceWrappersToWrapper,
    Fragment,
  );

  return function wrapComponent<Props>(
    Component: ComponentType<Props>,
  ): ComponentType<Props> {
    return function WrappedComponent(props: Props): ReactElement {
      return (
        <Wrapper>
          <Component key={null} {...props} />
        </Wrapper>
      );
    };
  };
}
