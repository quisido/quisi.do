export const filterOptions = (
  options: readonly string[],
  filterValue: string,
): readonly string[] => {
  const filter: string = filterValue.toLocaleLowerCase();

  if (filter.length === 0) {
    return options;
  }

  return options.filter((option: string): boolean =>
    option.toLocaleLowerCase().startsWith(filter),
  );
};
