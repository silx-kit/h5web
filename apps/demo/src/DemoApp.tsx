import { enableBigIntSerialization } from '@h5web/app';
import { lazy, Suspense } from 'react';
import { Redirect, Route, Switch } from 'wouter';

import Home from './Home';

// Split H5Wasm demo into its own bundle, and load it only when the demo is first visited
const H5GroveApp = lazy(async () => import('./H5GroveApp'));
const H5WasmApp = lazy(async () => import('./h5wasm/H5WasmApp'));
const HsdsApp = lazy(async () => import('./HsdsApp'));
const MockApp = lazy(async () => import('./MockApp'));

const query = new URLSearchParams(document.location.search);
// @ts-expect-error - Untyped global flag
globalThis.H5WEB_EXPERIMENTAL = query.has('experimental'); // eslint-disable-line unicorn/no-top-level-side-effects

enableBigIntSerialization(); // for `ScalarVis` and `MetadataViewer`

function DemoApp() {
  return (
    <Switch>
      <Route path="/">
        <Home />
      </Route>
      <Route path="/h5grove">
        <Suspense>
          <H5GroveApp />
        </Suspense>
      </Route>
      <Route path="/mock">
        <Suspense>
          <MockApp />
        </Suspense>
      </Route>
      <Route path="/hsds">
        <Suspense>
          <HsdsApp />
        </Suspense>
      </Route>
      <Route path="/h5wasm">
        <Suspense>
          <H5WasmApp />
        </Suspense>
      </Route>
      <Route>
        <Redirect to="/" replace />
      </Route>
    </Switch>
  );
}

export default DemoApp;
