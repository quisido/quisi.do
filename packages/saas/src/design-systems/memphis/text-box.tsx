import { type ChangeEvent, type ReactElement } from 'react';
import validateString from '../../utils/validate-string.js';
import { type TextBoxProps } from '../core/text-box-props.js';
import classes from './text-box.module.scss';

const textBoxClassName: string = validateString(classes['text-box']);
const inputClassName: string = validateString(classes['input']);
const textareaClassName: string = validateString(classes['textarea']);

const getFieldClassName = (multiline: boolean): string => {
  if (multiline) {
    return `${textBoxClassName} ${textareaClassName}`;
  }

  return `${textBoxClassName} ${inputClassName}`;
};

interface FieldProps {
  readonly multiline: boolean;
  readonly onChange: (value: string) => void;
  readonly value: string;
}

const Field = ({ multiline, onChange, value }: FieldProps): ReactElement => {
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ): void => {
    onChange(event.currentTarget.value);
  };

  if (multiline) {
    return (
      <textarea
        aria-multiline
        className={getFieldClassName(true)}
        onChange={handleChange}
        role="textbox"
        value={value}
      />
    );
  }

  return (
    <input
      aria-multiline={false}
      className={getFieldClassName(false)}
      onChange={handleChange}
      role="textbox"
      type="text"
      value={value}
    />
  );
};

export default function TextBox({
  label,
  multiline = false,
  onChange,
  value,
}: TextBoxProps): ReactElement {
  return (
    <label className={classes['root']} data-multiline={multiline}>
      <span aria-hidden="true" className={classes['dot-grid']} />
      <span aria-hidden="true" className={classes['sun']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['zigzag']} />
      <span className={classes['stage']}>
        <span className={classes['label']}>{label}</span>
        <span aria-hidden="true" className={classes['squiggle']} />
        <Field multiline={multiline} onChange={onChange} value={value} />
        <span aria-hidden="true" className={classes['confetti']} />
      </span>
    </label>
  );
}
