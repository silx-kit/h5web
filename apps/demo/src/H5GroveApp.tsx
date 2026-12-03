import {
  App,
  assertEnvVar,
  enableBigIntSerialization,
  H5GroveProvider,
} from '@h5web/app';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useSearchParams } from 'wouter';

import { getFeedbackURL } from './utils';

const URL = import.meta.env.VITE_H5GROVE_URL;
const FILEPATH = import.meta.env.VITE_H5GROVE_FALLBACK_FILEPATH;
const DEVTOOLS = import.meta.env.VITE_QUERY_DEVTOOLS === 'true';

enableBigIntSerialization(); // for `ScalarVis` and `MetadataViewer`

function H5GroveApp() {
  assertEnvVar(URL, 'VITE_H5GROVE_URL');
  assertEnvVar(FILEPATH, 'VITE_H5GROVE_FALLBACK_FILEPATH');

  const [searchParams] = useSearchParams();
  const filepath = searchParams.get('file') || FILEPATH;

  return (
    <H5GroveProvider url={URL} filepath={filepath}>
      <App
        sidebarOpen={!searchParams.has('wide')}
        getFeedbackURL={getFeedbackURL}
      />
      {DEVTOOLS && <ReactQueryDevtools />}
    </H5GroveProvider>
  );
}

export default H5GroveApp;
