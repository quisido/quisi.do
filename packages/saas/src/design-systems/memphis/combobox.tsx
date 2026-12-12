import { type MouseEvent, type ReactElement } from 'react';
import { type ComboboxProps } from '../core/combobox-props.js';
import classes from './combobox.module.scss';
import { ComboboxInput, ComboboxListbox } from './combobox-parts.js';
import { useCombobox } from './use-combobox.js';

export default function Combobox(props: ComboboxProps): ReactElement {
  const { label } = props;
  const view = useCombobox(props);

  const toggleListBox = (): void => {
    if (!view.interactive || view.filteredOptions.length === 0) {
      return;
    }

    view.dispatch({ expanded: !view.state.expanded, type: 'toggle' });
    view.inputRef.current?.focus();
  };

  return (
    <div aria-haspopup="listbox" className={classes['root']} ref={view.rootRef}>
      <span aria-hidden="true" className={classes['dots']} />
      <span aria-hidden="true" className={classes['triangle']} />
      <span aria-hidden="true" className={classes['squiggle']} />
      <label
        className={classes['label']}
        htmlFor={view.ids.inputId}
        id={view.ids.labelId}
      >
        {label}
      </label>
      <div className={classes['field']}>
        <ComboboxInput props={props} view={view} />
        <button
          aria-controls={view.ids.listBoxId}
          aria-expanded={view.state.expanded && view.filteredOptions.length > 0}
          aria-label={`Show ${label} options`}
          className={classes['button']}
          disabled={!view.interactive || view.filteredOptions.length === 0}
          onClick={toggleListBox}
          onMouseDown={(event: MouseEvent<HTMLButtonElement>): void => {
            event.preventDefault();
          }}
          tabIndex={-1}
          type="button"
        >
          <span aria-hidden="true" className={classes['arrow']} />
        </button>
      </div>
      <ComboboxListbox props={props} view={view} />
    </div>
  );
}
