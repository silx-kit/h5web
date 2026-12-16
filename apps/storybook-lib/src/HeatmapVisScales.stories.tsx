import {
  COLOR_SCALE_TYPES,
  getDomain,
  HeatmapVis,
  mockValues,
  ScaleType,
} from '@h5web/lib';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const twoD = mockValues.twoD();
const domain = getDomain(twoD.data);
const logSafeDomain = getDomain(twoD.data, { scaleType: ScaleType.Log });
const sqrtSafeDomain = getDomain(twoD.data, { scaleType: ScaleType.Sqrt });

const meta = preview.meta({
  title: 'Visualizations/HeatmapVis/Scales',
  component: HeatmapVis,
  decorators: [FillHeight],
  args: {
    dataArray: twoD,
    domain,
    scaleType: ScaleType.Linear,
    showGrid: true,
  },
  argTypes: {
    dataArray: { control: false },
    scaleType: {
      control: { type: 'inline-radio' },
      options: COLOR_SCALE_TYPES,
    },
  },
});

export const SymLogScale = meta.story({
  name: 'Symlog Scale',
  args: {
    scaleType: ScaleType.SymLog,
  },
});

export const LogScale = meta.story({
  args: {
    domain: logSafeDomain,
    scaleType: ScaleType.Log,
  },
});

export const SqrtScale = meta.story({
  name: 'Square Root Scale',
  args: {
    domain: sqrtSafeDomain,
    scaleType: ScaleType.Sqrt,
  },
});

export const GammaScale = meta
  .type<{ args: { gammaExponent: number } }>()
  .story({
    render: (args) => {
      const { gammaExponent, scaleType, ...otherArgs } = args;
      return (
        <HeatmapVis
          scaleType={[ScaleType.Gamma, gammaExponent]}
          {...otherArgs}
        />
      );
    },
    args: {
      gammaExponent: 0.4,
    },
    argTypes: {
      scaleType: { control: false },
      gammaExponent: { control: { type: 'range', min: 0, max: 10, step: 0.1 } },
    },
  });
