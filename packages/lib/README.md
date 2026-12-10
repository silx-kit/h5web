# H5Web Visualization Components

[![Docs](https://img.shields.io/website?down_message=offline&label=docs&up_message=online&url=https%3A%2F%2Fh5web.panosc.eu%2Fdocs%2F)](https://h5web.panosc.eu/docs/)
[![Version](https://img.shields.io/npm/v/@h5web/lib)](https://www.npmjs.com/package/@h5web/lib)

[H5Web](https://github.com/silx-kit/h5web) is a collection of React components
to visualize and explore data. It consists of two main packages:

- **[`@h5web/lib`](https://www.npmjs.com/package/@h5web/lib): visualization
  components built with
  [react-three-fiber](https://github.com/react-spring/react-three-fiber) (this
  library)**.
- [`@h5web/app`](https://www.npmjs.com/package/@h5web/app): a stand-alone,
  web-based viewer to explore HDF5 files.

While used in `@h5web/app` with HDF5 files, `@h5web/lib` visualization
components are **not tied to HDF5** and can be used to visualize data from any
source.

For more information, visit the
[Storybook documentation site](https://h5web.panosc.eu/docs/).

## Prerequisites

The `react` and `react-dom` dependencies must be installed in your project. Note
that as of version 19, `@h5web/lib` requires **React 19**.

This package supports TypeScript out of the box without the need to install a
separate `@types/` package.

## Getting started 🚀

```bash
npm install @h5web/lib @react-three/fiber@9 three ndarray

# If you use typescript, also install `@types/three`
npm install --save-dev @types/three
```

```tsx
import '@h5web/lib/styles.css';

import React from 'react';
import ndarray from 'ndarray';
import { HeatmapVis, getDomain } from '@h5web/lib';

// Initialise source 2D array
const values = [
  [0, 1, 2],
  [3, 4, 5],
];

// Flatten source array
const flatValues: number[] = values.flat(Infinity);

// Convert to ndarray and get domain
const dataArray = ndarray(flatValues, [2, 3]);
const domain = getDomain(dataArray);

function MyApp() {
  return (
    <div style={{ display: 'flex', height: '30rem' }}>
      <HeatmapVis dataArray={dataArray} domain={domain} />
    </div>
  );
}

export default MyApp;
```

### Example

An example Vite project demonstrating the use of `@h5web/lib` is available under
`/app/example-lib`. You can start it with `pnpm --filter example-lib start`. It
is also available as a
[codesandbox](https://codesandbox.io/p/sandbox/h5weblib-vite-xru04?file=%2Fsrc%2FApp.tsx).

### Browser support

H5Web works out of the box on **Firefox 102 ESR**. Support for older versions
might be achieved by polyfilling specific web platform features like
[`Object.hasOwn()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn).
