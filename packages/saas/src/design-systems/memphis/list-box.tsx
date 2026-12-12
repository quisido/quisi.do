import { type ChangeEvent, type ReactElement } from 'react';
import useElementId from '../../hooks/use-element-id.js';
import isDefined from '../../utils/is-defined.js';
import {
  type ListBoxOption,
  type ListBoxProps,
} from '../core/list-box-props.js';
import { type RequiredReactNode } from '../core/required-react-node.js';
import classes from './list-box.module.scss';

interface StageProps {
  readonly handleChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  readonly labelledBy: string | undefined;
  readonly options: readonly ListBoxOption[];
  readonly orientation: 'horizontal' | 'vertical';
  readonly selectId: string;
  readonly values: ReadonlySet<string>;
}

const ArtWork = (): ReactElement => (
  <>
    <span aria-hidden="true" className={classes['sun']} />
    <span aria-hidden="true" className={classes['triangle']} />
    <span aria-hidden="true" className={classes['squiggle']} />
    <span aria-hidden="true" className={classes['dots']} />
  </>
);

const PickerLabel = ({
  htmlFor,
  label,
}: Readonly<{ htmlFor: string; label: RequiredReactNode }>): ReactElement => (
  <label className={classes['label']} htmlFor={htmlFor}>
    <span aria-hidden="true" className={classes['label-mark']}>
      PICK!
    </span>
    <span className={classes['label-text']}>{label}</span>
  </label>
);

const Stage = ({
  handleChange,
  labelledBy,
  options,
  orientation,
  selectId,
  values,
}: StageProps): ReactElement => (
  <div className={classes['stage']}>
    <span aria-hidden="true" className={classes['stage-shadow']} />
    <span aria-hidden="true" className={classes['stage-stripes']} />
    <select
      aria-labelledby={labelledBy}
      aria-orientation={orientation}
      className={classes['select']}
      id={selectId}
      multiple
      onChange={handleChange}
      role="listbox"
      value={[...values]}
    >
      {options.map(({ children, value }: ListBoxOption): ReactElement => (
        <option className={classes['option']} key={value} value={value}>
          {children}
        </option>
      ))}
    </select>
  </div>
);

export default function ListBox({
  label,
  labelledBy,
  onChange,
  options,
  orientation = 'vertical',
  values,
}: ListBoxProps): ReactElement {
  const selectId: string = useElementId();

  const handleChange = ({
    currentTarget: { selectedOptions },
  }: ChangeEvent<HTMLSelectElement>): void => {
    onChange(
      new Set(
        Array.from(
          selectedOptions,
          (option: HTMLOptionElement): string => option.value,
        ),
      ),
    );
  };

  return (
    <div className={classes['list-box']} data-orientation={orientation}>
      <ArtWork />
      {isDefined(label) && <PickerLabel htmlFor={selectId} label={label} />}
      <Stage
        handleChange={handleChange}
        labelledBy={labelledBy}
        options={options}
        orientation={orientation}
        selectId={selectId}
        values={values}
      />
      <span aria-hidden="true" className={classes['caption']}>
        CTRL / ⌘ + CLICK FOR A MIX
      </span>
    </div>
  );
}
