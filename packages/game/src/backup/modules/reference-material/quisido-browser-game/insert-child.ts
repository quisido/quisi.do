const insertChild = <Child>(
  children: readonly Child[],
  child: Child,
  beforeChild?: Child | undefined,
): readonly Child[] => {
  if (child === beforeChild) {
    return children;
  }

  const withoutChild: readonly Child[] = children.filter((existingChild) => existingChild !== child);

  if (beforeChild === undefined) {
    return [...withoutChild, child];
  }

  const nextIndex: number = withoutChild.indexOf(beforeChild);
  if (nextIndex === -1) {
    return [...withoutChild, child];
  }

  return [...withoutChild.slice(0, nextIndex), child, ...withoutChild.slice(nextIndex)];
};

export { insertChild };
