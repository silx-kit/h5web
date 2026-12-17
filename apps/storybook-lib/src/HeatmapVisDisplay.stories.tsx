import {
  Annotation,
  DefaultInteractions,
  getDomain,
  HeatmapVis,
  mockValues,
} from '@h5web/lib';
import { formatTooltipVal } from '@h5web/shared/vis-utils';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const twoD = mockValues.twoD();
const domain = getDomain(twoD.data);
const asymTwoD = mockValues.twoD_asym();

const meta = preview.meta({
  title: 'Visualizations/HeatmapVis/Display',
  component: HeatmapVis,
  decorators: [FillHeight],
  args: {
    dataArray: twoD,
    domain,
    aspect: 'equal',
    showGrid: true,
  },
  argTypes: {
    dataArray: { control: false },
    aspect: {
      control: { type: 'inline-radio' },
      options: ['auto', 'equal', 0.25],
    },
  },
});

export const AutoAspectRatio = meta.story({
  args: {
    aspect: 'auto',
  },
});

export const CustomAspectRatio = meta.story({
  args: {
    aspect: 0.25,
  },
});

export const FlipXAxis = meta.story({
  args: {
    dataArray: asymTwoD,
    flipXAxis: true,
  },
});

export const FlipYAxis = meta.story({
  args: {
    dataArray: asymTwoD,
    flipYAxis: true,
  },
});

export const NoGrid = meta.story({
  args: {
    showGrid: false,
  },
});

export const CustomTooltip = meta.story({
  args: {
    abscissaParams: {
      value: Array.from({ length: twoD.shape[1] }, (_, i) => 100 + 10 * i),
    },
    ordinateParams: {
      value: Array.from({ length: twoD.shape[0] }, (_, i) => -5 + 0.5 * i),
    },
    renderTooltip: (data) => {
      const { abscissa, ordinate, xi, yi, x, y } = data;
      return (
        <>
          <div>
            <strong>{`value = ${twoD.get(yi, xi)}`}</strong>
          </div>
          <div>{`abscissa = ${abscissa}, ordinate = ${ordinate}`}</div>
          <div>{`xi = ${xi}, yi = ${yi}`}</div>
          <div>{`x = ${formatTooltipVal(x)}, y=${formatTooltipVal(y)}`}</div>
        </>
      );
    },
  },
});

export const WheelCapture = meta.story({
  decorators: [
    (VisCanvasStory) => (
      <>
        <div style={{ display: 'flex', height: '100vh' }}>
          <VisCanvasStory />
        </div>
        <div style={{ height: 500 }} />
      </>
    ),
  ],
});

export const WithTitle = meta.story({
  args: {
    title: 'Pretty colors',
  },
});

export const WithAxisLabels = meta.story({
  args: {
    abscissaParams: { label: 'Latitude' },
    ordinateParams: { label: 'Longitude' },
  },
});

export const WithAnnotation = meta.story({
  render: (args) => (
    <HeatmapVis {...args}>
      <DefaultInteractions />
      <Annotation x={10} y={16} style={{ color: 'white' }}>
        HTML annotation positioned at (10, 16)
      </Annotation>
      <Annotation
        x={25}
        y={10}
        center
        style={{ width: 180, color: 'white', textAlign: 'center' }}
      >
        Another annotation, <strong>centred</strong> on (25, 10)
      </Annotation>
    </HeatmapVis>
  ),
});
