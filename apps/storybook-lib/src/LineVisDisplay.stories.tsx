import {
  Annotation,
  CurveType,
  getDomain,
  LineVis,
  mockValues,
} from '@h5web/lib';
import { formatTooltipVal } from '@h5web/shared/vis-utils';

import preview from '../.storybook/preview';
import FillHeight from './decorators/FillHeight';

const oneD = mockValues.oneD_linear();
const domain = getDomain(oneD.data);
const linOneD = mockValues.oneD_linear();

const meta = preview.meta({
  title: 'Visualizations/LineVis/Display',
  component: LineVis,
  decorators: [FillHeight],
  args: {
    dataArray: oneD,
    domain,
    curveType: CurveType.LineOnly,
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
  },
});

export const Glyphs = meta.story({
  args: {
    curveType: CurveType.GlyphsOnly,
  },
});

export const LineAndGlyphs = meta.story({
  name: 'Line & Glyphs',
  args: {
    curveType: CurveType.LineAndGlyphs,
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
      value: Array.from({ length: linOneD.size }, (_, i) => -10 + 0.5 * i),
    },
    renderTooltip: (data) => {
      const { abscissa, xi, x } = data;
      return (
        <>
          <div>
            <strong>{`value = ${linOneD.get(xi)}`}</strong>
          </div>
          <div>{`abscissa = ${abscissa}`}</div>
          <div>{`xi = ${xi}`}</div>
          <div>{`x = ${formatTooltipVal(x)}`}</div>
        </>
      );
    },
  },
});

export const WithTitle = meta.story({
  args: {
    title: 'A simple curve',
  },
});

export const WithAxisLabels = meta.story({
  args: {
    abscissaParams: { label: 'Time' },
    ordinateLabel: 'Position',
  },
});

export const WithAnnotation = meta.story({
  render: (args) => (
    <LineVis {...args}>
      <Annotation x={30} y={10} style={{ width: '100px' }}>
        a very simple line
      </Annotation>
    </LineVis>
  ),
});
