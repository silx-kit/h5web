import {
  getDomain,
  HeatmapVis,
  INTERPOLATORS,
  mockValues,
  ScaleType,
} from '@h5web/lib';
import { assertDefined } from '@h5web/shared/guards';
import { COLOR_SCALE_TYPES } from '@h5web/shared/vis-models';
import { toTypedNdArray } from '@h5web/shared/vis-utils';
import ndarray from 'ndarray';
import { LinearFilter, NearestFilter } from 'three';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const twoD = mockValues.twoD();
const domain = getDomain(twoD.data);

const alphaArray = ndarray(
  twoD.data.map((x) => Math.abs(x)),
  twoD.shape,
);
const alphaDomain = getDomain(alphaArray);
assertDefined(alphaDomain);

const meta = preview.meta({
  title: 'Visualizations/HeatmapVis',
  component: HeatmapVis,
  decorators: [FillHeight],
  args: {
    dataArray: twoD,
    domain,
    colorMap: 'Viridis',
    scaleType: ScaleType.Linear,
    aspect: 'equal',
    showGrid: true,
    magFilter: NearestFilter,
    minFilter: NearestFilter,
  },
  argTypes: {
    dataArray: { control: false },
    colorMap: {
      control: { type: 'select' },
      options: Object.keys(INTERPOLATORS),
    },
    scaleType: {
      control: { type: 'inline-radio' },
      options: COLOR_SCALE_TYPES,
    },
    aspect: {
      control: { type: 'inline-radio' },
      options: ['auto', 'equal', 0.25],
    },
    magFilter: {
      control: {
        type: 'inline-radio',
        labels: { [NearestFilter]: 'nearest', [LinearFilter]: 'linear' },
      },
      options: [NearestFilter, LinearFilter], // https://threejs.org/docs/#api/en/constants/Textures
    },
    minFilter: {
      control: {
        type: 'inline-radio',
        labels: { [NearestFilter]: 'nearest', [LinearFilter]: 'linear' },
      },
      options: [NearestFilter, LinearFilter], // ... and more https://threejs.org/docs/#api/en/constants/Textures
    },
  },
});

export default meta;

export const Default = meta.story();

export const Domain = meta.story({
  args: {
    domain: [-400, 400],
  },
});

export const ColorMap = meta.story({
  args: {
    colorMap: 'Rainbow',
  },
});

export const InvertColorMap = ColorMap.extend({
  args: {
    invertColorMap: true,
  },
});

export const Interpolator = meta.story({
  args: {
    colorMap: INTERPOLATORS.BuPu,
  },
});

export const AxisValues = meta.story({
  args: {
    abscissaParams: {
      value: Array.from(
        { length: twoD.shape[1] }, // works even when right edge of last pixel is not provided
        (_, i) => 100 + 10 * i,
      ),
    },
    ordinateParams: {
      value: Array.from({ length: twoD.shape[0] + 1 }, (_, i) => -100 + 10 * i),
    },
  },
});

export const DescendingAxisValues = meta.story({
  args: {
    abscissaParams: {
      value: Array.from(
        { length: twoD.shape[1] }, // works even when right edge of last pixel is not provided
        (_, i) => -100 - 10 * i,
      ),
    },
    ordinateParams: {
      value: Array.from({ length: twoD.shape[0] + 1 }, (_, i) => -100 - 10 * i),
    },
  },
});

export const Alpha = meta.story({
  args: {
    alpha: {
      array: alphaArray,
      domain: alphaDomain,
    },
  },
});

export const IgnoreValue = meta.story({
  args: {
    ignoreValue: (val) => val >= 0 && val <= 100,
  },
});

export const IgnoredColor = meta.story({
  args: {
    ignoreValue: (val) => val >= 0 && val <= 100,
    ignoredColor: 'lightblue',
  },
});

export const TypedArray = meta.story({
  args: {
    dataArray: toTypedNdArray(twoD, Float32Array),
    alpha: {
      array: toTypedNdArray(alphaArray, Float32Array),
      domain: alphaDomain,
    },
  },
});

export const ChangeInteractionKeys = meta.story({
  args: {
    interactions: {
      xAxisZoom: false,
      yAxisZoom: false,
      selectToZoom: {
        modifierKey: 'Shift',
      },
    },
  },
});
