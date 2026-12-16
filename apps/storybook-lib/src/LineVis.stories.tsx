import {
  CurveType,
  getCombinedDomain,
  getDomains,
  LineVis,
  mockValues,
  ScaleType,
} from '@h5web/lib';
import { AXIS_SCALE_TYPES } from '@h5web/shared/vis-models';
import { createArrayFromView, toTypedNdArray } from '@h5web/shared/vis-utils';
import ndarray from 'ndarray';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const oneD = mockValues.oneD_linear();

const primaryArray = createArrayFromView(mockValues.twoD().pick(0));
const secondaryArray = createArrayFromView(mockValues.secondary().pick(0));
const tertiaryArray = createArrayFromView(mockValues.tertiary().pick(0));

const abscissas = Array.from({ length: oneD.size }, (_, i) => -10 + 0.5 * i);
const errorsOneD = ndarray(
  Array.from({ length: oneD.size }, (_, i) => Math.abs(10 - 0.5 * i)),
  oneD.shape,
);

const meta = preview.meta({
  title: 'Visualizations/LineVis',
  component: LineVis,
  decorators: [FillHeight],
  args: {
    dataArray: oneD,
    domain: undefined, // compute dynamically in each story based on scale type, errors and auxiliaries
    curveType: CurveType.LineOnly,
    scaleType: ScaleType.Linear,
    showGrid: true,
  },
  argTypes: {
    curveType: {
      control: { type: 'inline-radio' },
      options: [
        CurveType.LineOnly,
        CurveType.GlyphsOnly,
        CurveType.LineAndGlyphs,
      ],
    },
    scaleType: {
      control: { type: 'inline-radio' },
      options: AXIS_SCALE_TYPES,
    },
  },
});

export const Default = meta.story({
  render: (args) => {
    const {
      dataArray,
      domain,
      scaleType,
      errorsArray,
      auxiliaries,
      showErrors,
      ignoreValue,
    } = args;

    // If story doesn't provide `domain`, compute it automatically
    const auxArrays = (auxiliaries || []).map(({ array }) => array);
    const auxErrorsArrays = (auxiliaries || []).map(({ errors }) => errors);

    const effectiveDomain =
      domain ||
      getCombinedDomain(
        getDomains([dataArray, ...auxArrays], {
          errorsArrays: [errorsArray, ...auxErrorsArrays],
          includeErrors: showErrors,
          scaleType,
          ignoreValue,
        }),
      );

    return <LineVis {...args} domain={effectiveDomain} />;
  },
});

export const Domain = Default.extend({
  args: {
    domain: [1, 20], // compatible with all scale types
  },
});

export const Abscissas = Default.extend({
  args: {
    abscissaParams: {
      value: abscissas,
    },
  },
});

export const DescendingAbscissas = Default.extend({
  args: {
    abscissaParams: {
      value: [...abscissas].reverse(),
    },
  },
});

export const ErrorBars = Default.extend({
  args: {
    errorsArray: errorsOneD,
    showErrors: true,
  },
});

export const AuxiliaryArrays = Default.extend({
  args: {
    dataArray: primaryArray,
    auxiliaries: [
      { label: 'secondary', array: secondaryArray },
      { label: 'tertiary', array: tertiaryArray },
    ],
  },
});

export const AuxiliaryErrors = Default.extend({
  args: {
    dataArray: primaryArray,
    errorsArray: errorsOneD,
    auxiliaries: [
      { label: 'secondary', array: secondaryArray, errors: errorsOneD },
      { label: 'tertiary', array: tertiaryArray },
    ],
    showErrors: true,
  },
});

export const TypedArrays = Default.extend({
  args: {
    dataArray: toTypedNdArray(primaryArray, Float32Array),
    errorsArray: toTypedNdArray(errorsOneD, Float32Array),
    auxiliaries: [
      {
        label: 'secondary',
        array: toTypedNdArray(secondaryArray, Float32Array),
      },
    ],
    showErrors: true,
  },
});

export const IgnoreValue = Default.extend({
  args: {
    ignoreValue: (val) => val % 5 === 0,
  },
});
