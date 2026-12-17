import { ColorBar, getInterpolator, ScaleType } from '@h5web/lib';
import { COLOR_SCALE_TYPES } from '@h5web/shared/vis-models';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

export interface StoryProps {
  domainMin: number;
  domainMax: number;
}

const meta = preview.type<{ args: StoryProps }>().meta({
  title: 'Building Blocks/ColorBar',
  component: ColorBar,
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', padding: '0 2rem 0.75rem' }}>
        <Story />
      </div>
    ),
    FillHeight,
  ],
  args: {
    domain: undefined,
  },
  argTypes: {
    domain: { control: false },
    domainMin: {
      control: { type: 'range', min: -10, max: 10, step: 0.1 },
    },
    domainMax: {
      control: { type: 'range', min: -10, max: 10, step: 0.1 },
    },
    scaleType: {
      control: { type: 'inline-radio' },
      options: COLOR_SCALE_TYPES,
    },
  },
});

export const Default = meta.story({
  render: (args) => {
    const { domainMin: min, domainMax: max, ...colorBarArgs } = args;
    return <ColorBar {...colorBarArgs} domain={[min, max]} />;
  },
  args: {
    domainMin: 0.1,
    domainMax: 1,
    scaleType: ScaleType.Linear,
    interpolator: getInterpolator('Viridis'),
  },
});

export const Interpolator = Default.extend({
  args: {
    interpolator: getInterpolator('Blues'),
  },
});

export const InvertedInterpolator = Default.extend({
  args: {
    interpolator: getInterpolator('Viridis', true),
  },
});

export const WithBounds = Default.extend({
  args: {
    domainMin: -235.111,
    domainMax: 98_765,
    withBounds: true,
  },
});

export const LogScale = Default.extend({
  args: {
    scaleType: ScaleType.Log,
  },
});

export const NegativeLogScale = LogScale.extend({
  name: 'Log Scale with negative domain',
  args: {
    domainMin: -10,
    domainMax: -1,
  },
});

export const SymLogScale = Default.extend({
  args: {
    scaleType: ScaleType.SymLog,
    domainMin: -6,
    domainMax: 6,
  },
});

export const EmptyDomain = Default.extend({
  args: {
    domainMin: 0,
    domainMax: 0,
    withBounds: true,
  },
});

export const Horizontal = Default.extend({
  args: {
    horizontal: true,
  },
});

export const HorizontalWithBounds = Horizontal.extend({
  args: {
    domainMin: -235.111,
    domainMax: 98_765,
    withBounds: true,
  },
});
