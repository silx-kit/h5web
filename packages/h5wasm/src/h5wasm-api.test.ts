import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

import { getGroupSnapshot } from '@h5web/app';
import { expect, test } from 'vitest';

import { H5WasmApi } from './h5wasm-api';
import remote from './worker-api';

const SKIP = import.meta.env.VITE_H5WASM_SKIP === 'true';

test.skipIf(SKIP).each(['sample.h5', 'links.h5'])(
  'test file `%s` matches snapshot',
  async (filename) => {
    const filePath = resolve(process.cwd(), `support/files/dist/${filename}`);
    expect(existsSync(filePath), `${filename} doesn't exist`).toBe(true);

    const { buffer } = new Uint8Array(await readFile(filePath)); // https://stackoverflow.com/a/79345743
    const fileId = remote.openFileBuffer(buffer);

    const api = new H5WasmApi(remote, filename, fileId);
    const root = await getGroupSnapshot(api, '/');

    expect(root.children).toMatchSnapshot();
  },
);
