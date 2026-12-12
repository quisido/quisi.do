import { type ChangeEvent, type ReactElement } from 'react';
import isDefined from '../../utils/is-defined.js';
import { type Radio, type RadioGroupProps } from '../core/radio-group-props.js';
import useRadioGroup from '../core/use-radio-group.js';
import classes from './radio-group.module.scss';

const NUMBER_WIDTH = 2;

interface GroupLabelProps {
  readonly id: string | undefined;
  readonly label: string;
}

interface RadioInputProps<T extends string | number> {
  readonly checked: boolean;
  readonly groupName: string;
  readonly index: number;
  readonly label: string;
  readonly onChange: (value: T) => void;
  readonly positionInSet: number | undefined;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly setSize: number;
  readonly value: T;
}

const GroupLabel = ({ id, label }: GroupLabelProps): ReactElement => (
  <div className={classes['radio-group-label']} id={id}>
    <span>{label}</span>
    <i aria-hidden="true">Tune in!</i>
  </div>
);

const RadioInput = <T extends string | number>({
  checked,
  groupName,
  index,
  label,
  onChange,
  positionInSet,
  readOnly,
  required,
  setSize,
  value,
}: RadioInputProps<T>): ReactElement => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (readOnly || !event.currentTarget.checked) {
      return;
    }

    onChange(value);
  };

  return (
    <label className={classes['radio-label']} data-checked={String(checked)}>
      <input
        aria-checked={checked}
        aria-posinset={positionInSet}
        aria-readonly={readOnly}
        aria-required={required}
        aria-setsize={setSize}
        checked={checked}
        className={classes['radio']}
        name={groupName}
        onChange={handleChange}
        readOnly={readOnly}
        required={required}
        role="radio"
        type="radio"
        value={value}
      />
      <span aria-hidden="true" className={classes['number']}>
        {String(index + 1).padStart(NUMBER_WIDTH, '0')}
      </span>
      <span aria-hidden="true" className={classes['dial']} />
      <span className={classes['label-text']}>{label}</span>
      <span aria-hidden="true" className={classes['confetti']} />
    </label>
  );
};

interface ChoicesProps<T extends string | number> {
  readonly groupName: string;
  readonly groupValue: T | null;
  readonly onChange: (value: T) => void;
  readonly ownsProp: RadioGroupProps<T>['owns'];
  readonly radios: ReadonlyArray<Radio<T>>;
  readonly readOnly: boolean;
  readonly required: boolean;
  readonly setSize: number;
}

const Choices = <T extends string | number>({
  groupName,
  groupValue,
  onChange,
  ownsProp,
  radios,
  readOnly,
  required,
  setSize,
}: ChoicesProps<T>): ReactElement => {
  const getPositionInSet = (index: number): number | undefined => {
    if (ownsProp !== undefined) {
      return undefined;
    }

    return index + 1;
  };

  return (
    <div className={classes['choices']}>
      {radios.map(
        (
          { key, label, positionInSet: positionInSetProp, value }: Radio<T>,
          index: number,
        ): ReactElement => (
          <RadioInput<T>
            key={key}
            checked={value === groupValue}
            groupName={groupName}
            index={index}
            label={label}
            onChange={onChange}
            positionInSet={positionInSetProp ?? getPositionInSet(index)}
            readOnly={readOnly}
            required={required}
            setSize={setSize}
            value={value}
          />
        ),
      )}
    </div>
  );
};

export default function RadioGroup<
  T extends string | number = string | number,
>({
  children,
  label,
  labelledBy: labelledByProp,
  onChange,
  owns: ownsProp,
  radios,
  readOnly = false,
  required = false,
  value: groupValue = null,
}: RadioGroupProps<T>): ReactElement {
  const { id, labelledBy, owns, setSize } = useRadioGroup({
    hasLabel: label !== undefined,
    labelledBy: labelledByProp,
    owns: ownsProp,
    radiosSize: radios.length,
  });

  return (
    <div
      aria-labelledby={labelledBy}
      aria-owns={owns}
      aria-readonly={readOnly}
      aria-required={required}
      className={classes['radio-group']}
      id={id}
      role="radiogroup"
    >
      <span aria-hidden="true" className={classes['orbit']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      {isDefined(label) && <GroupLabel id={labelledBy} label={label} />}
      <Choices<T>
        groupValue={groupValue}
        groupName={id}
        onChange={onChange}
        ownsProp={ownsProp}
        radios={radios}
        readOnly={readOnly}
        required={required}
        setSize={setSize}
      />
      {children}
    </div>
  );
}
