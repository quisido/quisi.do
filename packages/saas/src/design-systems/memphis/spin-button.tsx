import type { ChangeEvent, ReactElement } from 'react';
import type { SpinButtonProps } from '../core/spin-button-props.js';
import useId from '../core/use-id.js';
import classes from './spin-button.module.scss';

const ArtWork = (): ReactElement => (
  <span aria-hidden="true" className={classes['confetti']}>
    <span className={classes['sun']} />
    <span className={classes['triangle']} />
    <span className={classes['squiggle']} />
    <span className={classes['dots']} />
  </span>
);

const Decrement = (): ReactElement => (
  <span aria-hidden="true" className={classes['decrement']}>
    −
  </span>
);

const Increment = (): ReactElement => (
  <span aria-hidden="true" className={classes['increment']}>
    +
  </span>
);

const Footer = (): ReactElement => (
  <span aria-hidden="true" className={classes['footer']}>
    <span>TURN</span>
    <span className={classes['arrow']}>↗</span>
    <span>TYPE</span>
  </span>
);

export default function SpinButton({
  label,
  max,
  min,
  name,
  onChange,
  step,
  value,
}: SpinButtonProps): ReactElement {
  const id: string = useId();
  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const newValue: number = parseFloat(event.target.value);
    if (isNaN(newValue)) {
      return;
    }

    onChange(newValue);
  };

  return (
    <label className={classes['root']} htmlFor={id}>
      <ArtWork />
      <span className={classes['label']}>
        <span className={classes['label-text']}>{label}</span>
      </span>
      <span className={classes['stage']}>
        <Decrement />
        <span className={classes['input-frame']}>
          <input
            aria-valuemax={max}
            aria-valuemin={min}
            aria-valuenow={value}
            className={classes['spin-button']}
            id={id}
            max={max}
            min={min}
            name={name}
            role="spinbutton"
            onChange={handleChange}
            step={step}
            type="number"
            value={value}
          />
        </span>
        <Increment />
      </span>
      <Footer />
    </label>
  );
}
