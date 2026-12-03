import './styles.css'; // global styles

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import DemoApp from './DemoApp';

const rootElem = document.querySelector('#root')!; // eslint-disable-line @typescript-eslint/no-non-null-assertion

createRoot(rootElem).render(
  <StrictMode>
    <DemoApp />
  </StrictMode>,
);
