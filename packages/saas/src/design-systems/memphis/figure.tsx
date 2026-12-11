import { type ReactElement, type ReactNode } from 'react';
import { type FigureProps } from '../core/figure-props.js';
import useFigure from '../core/use-figure.js';
import classes from './figure.module.scss';

interface FigureCaptionProps {
  readonly description?: ReactNode | undefined;
  readonly descriptionId: string;
  readonly name?: ReactNode | undefined;
  readonly nameId: string;
}

const FigureCaption = ({
  description,
  descriptionId,
  name,
  nameId,
}: FigureCaptionProps): ReactElement | null => {
  if (description === undefined && name === undefined) {
    return null;
  }

  return (
    <figcaption className={classes['caption']} role="caption">
      {name !== undefined && <div id={nameId}>{name}</div>}
      {description !== undefined && <div id={descriptionId}>{description}</div>}
    </figcaption>
  );
};

export default function Figure({
  caption,
  captionPosition = 'start',
  children,
  description,
  id,
  label,
  labelledBy: labelledByProp,
}: FigureProps): ReactElement {
  const { describedBy, descriptionId, details, labelledBy, nameId } = useFigure(
    { description, label, labelledBy: labelledByProp },
  );

  return (
    <figure
      aria-describedby={describedBy}
      aria-details={details}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={classes['figure']}
      id={id}
    >
      {captionPosition === 'start' && (
        <FigureCaption
          description={description}
          descriptionId={descriptionId}
          name={caption}
          nameId={nameId}
        />
      )}
      <div aria-hidden="true" className={classes['orbit']} />
      <div aria-hidden="true" className={classes['confetti']} />
      <div aria-hidden="true" className={classes['triangle']} />
      <div aria-hidden="true" className={classes['squiggle']} />
      <div className={classes['content']}>{children}</div>
      {captionPosition === 'end' && (
        <FigureCaption
          description={description}
          descriptionId={descriptionId}
          name={caption}
          nameId={nameId}
        />
      )}
    </figure>
  );
}
