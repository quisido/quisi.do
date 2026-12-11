import { type ReactElement, type SubmitEvent } from 'react';
import { type FormProps } from '../core/form-props.js';
import useForm from '../core/use-form.js';
import classes from './form.module.scss';
import Heading from './heading.js';

export default function Form({
  children,
  heading,
  label,
  labelledBy: labelledByProp,
  onSubmit,
}: FormProps): ReactElement {
  const { headingId, labelledBy } = useForm({
    label,
    labelledBy: labelledByProp,
  });

  const handleSubmit = (ev: SubmitEvent<HTMLFormElement>): void => {
    ev.preventDefault();
    onSubmit();
  };

  return (
    <form
      aria-label={label}
      aria-labelledby={labelledBy}
      className={classes['form']}
      onSubmit={handleSubmit}
    >
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['confetti']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <Heading className={classes['heading']} id={headingId}>
        {heading}
      </Heading>
      <div className={classes['content']}>{children}</div>
    </form>
  );
}
