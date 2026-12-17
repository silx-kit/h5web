import {
  AXIS_SCALE_TYPES,
  getDomain,
  LineVis,
  mockValues,
  ScaleType,
} from '@h5web/lib';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const oneD = mockValues.oneD_linear();
const xLog = mockValues.X_log(); // eslint-disable-line new-cap

const meta = preview.meta({
  title: 'Visualizations/LineVis/Scales',
  component: LineVis,
  decorators: [FillHeight],
  args: {
    dataArray: oneD,
    domain: undefined, // compute dynamically in `render` based on data array and scale type
    showGrid: true,
  },
  argTypes: {
    scaleType: {
      control: { type: 'inline-radio' },
      options: AXIS_SCALE_TYPES,
    },
  },
  render: (args) => {
    const { dataArray, scaleType } = args;
    return (
      <LineVis {...args} domain={getDomain(dataArray.data, { scaleType })} />
    );
  },
});

export const SymLogForY = meta.story({
  name: 'Symlog for Y',
  args: {
    scaleType: ScaleType.SymLog,
  },
});

export const LogForY = meta.story({
  name: 'Log for Y',
  args: {
    scaleType: ScaleType.Log,
  },
});

export const SymLogForX = meta.story({
  name: 'Symlog for X',
  args: {
    dataArray: xLog,
    abscissaParams: { scaleType: ScaleType.SymLog },
  },
});

export const LogForX = meta.story({
  name: 'Log for X',
  args: {
    dataArray: xLog,
    abscissaParams: { scaleType: ScaleType.Log },
  },
});

export const LogLog = meta.story({
  args: {
    dataArray: xLog,
    scaleType: ScaleType.Log,
    abscissaParams: { scaleType: ScaleType.Log },
  },
});
