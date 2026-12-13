import type { ChangeEvent, ReactElement, Ref } from 'react';
import type { CheckboxProps } from '../core/checkbox-props.js';
import toChecked from '../core/to-checked.js';
import useIndeterminate from '../core/use-indeterminate.js';
import classes from './checkbox.module.scss';

function Decor(): ReactElement {
  return (
    <span aria-hidden="true" className={classes['art']}>
      <span className={classes['shadow']} />
      <span className={classes['tile']}>
        <span className={classes['mark']} />
      </span>
      <span className={classes['sun']} />
      <span className={classes['triangle']} />
      <span className={classes['sprinkles']} />
    </span>
  );
}

export default function Checkbox({
  disabled = false,
  label,
  onCheck,
  onUncheck,
  readOnly = false,
  required = false,
  value,
}: CheckboxProps): ReactElement {
  const checked: boolean | undefined = toChecked(value);

  const ref: Ref<HTMLInputElement> = useIndeterminate(value);

  const handleChange = (ev: ChangeEvent<HTMLInputElement>): void => {
    if (ev.currentTarget.checked) {
      onCheck();
    } else {
      onUncheck();
    }
  };

  return (
    <label className={classes['root']}>
      <input
        aria-checked={undefined}
        aria-disabled={disabled}
        aria-readonly={readOnly}
        aria-required={required}
        checked={checked}
        className={classes['checkbox']}
        disabled={disabled}
        onChange={handleChange}
        readOnly={readOnly}
        required={required}
        ref={ref}
        role="checkbox"
        type="checkbox"
      />
      <Decor />
      <span className={classes['label']}>{label}</span>
    </label>
  );
}
