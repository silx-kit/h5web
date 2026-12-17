import {
  type CustomDomain,
  DomainWidget,
  getInterpolator,
  ScaleType,
} from '@h5web/lib';
import { COLOR_SCALE_TYPES } from '@h5web/shared/vis-models';
import { useState } from 'react';

import preview from '../.storybook/preview';
import CenterTop from './decorators/CenterTop';

const meta = preview.meta({
  title: 'Toolbar/DomainWidget',
  component: DomainWidget,
  decorators: [CenterTop],
  args: {
    customDomain: [null, null],
    onCustomDomainChange: () => {},
  },
  argTypes: {
    customDomain: { control: false },
    scaleType: {
      control: { type: 'inline-radio' },
      options: COLOR_SCALE_TYPES,
    },
  },
});

export const Default = meta.story({
  render: (args) => {
    const { customDomain: initialDomain, ...otherArgs } = args;
    const [domain, setDomain] = useState<CustomDomain>(initialDomain);

    return (
      <DomainWidget
        {...otherArgs}
        customDomain={domain}
        onCustomDomainChange={setDomain}
      />
    );
  },
  args: {
    dataDomain: [4, 400],
    scaleType: ScaleType.Linear,
  },
});

export const WithError = Default.extend({
  args: {
    customDomain: [20, 10], // higher min
  },
});

export const Disabled = Default.extend({
  args: {
    disabled: true,
  },
});

export const Histogram = Default.extend({
  args: {
    histogram: {
      values: [130, 92, 76, 68, 60, 52, 50, 26],
      bins: [4, 53.5, 103, 152.5, 202, 251.5, 301, 350.5, 400],
    },
  },
});

export const HistogramBiggerThanDataDomain = Histogram.extend({
  args: {
    dataDomain: [100, 300],
  },
});

export const HistogramWithInterpolator = Histogram.extend({
  args: {
    histogram: {
      ...Histogram.input.args.histogram,
      interpolator: getInterpolator('Blues', true),
    },
  },
});

export const HistogramWithoutLeftAxis = HistogramWithInterpolator.extend({
  args: {
    histogram: {
      ...HistogramWithInterpolator.input.args.histogram,
      showLeftAxis: false,
    },
  },
});

export const TypedHistogram = Default.extend({
  args: {
    histogram: {
      values: new Int32Array([26, 50, 52, 60, 68, 76, 92, 130]),
      bins: new Float32Array([
        4, 53.5, 103, 152.5, 202, 251.5, 301, 350.5, 400,
      ]),
    },
  },
});
