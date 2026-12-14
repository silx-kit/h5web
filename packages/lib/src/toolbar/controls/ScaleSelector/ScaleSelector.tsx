import { type ScaleType } from '@h5web/shared/vis-models';

import toolbarStyles from '../../Toolbar.module.css';
import Selector from '../Selector/Selector';
import { SCALE_OPTIONS } from './models';

interface Props<T extends ScaleType> {
  label?: string;
  value: T;
  onScaleChange: (scale: T) => void;
  options: T[];
}

function ScaleSelector<T extends ScaleType>(props: Props<T>) {
  const { label, value, onScaleChange, options } = props;

  return (
    <Selector
      label={label}
      value={value}
      onChange={onScaleChange}
      options={options}
      renderOption={(option) => {
        const { label: optLabel, Icon, description } = SCALE_OPTIONS[option];
        return (
          <>
            <Icon className={toolbarStyles.icon} />
            {description ? (
              <abbr title={description}>{optLabel}</abbr>
            ) : (
              <span>{optLabel}</span>
            )}
          </>
        );
      }}
    />
  );
}

export default ScaleSelector;
