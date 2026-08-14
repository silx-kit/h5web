import { H5T_CLASS } from '@h5web/shared/h5t';
import { type Metadata } from 'h5wasm';
import { expect, test } from 'vitest';

import { pairComplex } from './worker-utils';

function meta(shape: number[] | null, type = H5T_CLASS.COMPLEX): Metadata {
  return { type, shape } as unknown as Metadata;
}

test('pair up interleaved components of native complex values', () => {
  const pairs = [
    [1, 2],
    [3, 4],
  ];

  expect(pairComplex(new Float64Array([1, 2, 3, 4]), meta([2]))).toEqual(pairs);
  expect(pairComplex([1, 2, 3, 4], meta([2]))).toEqual(pairs); // attribute
  expect(pairComplex([1, 2], meta([1]))).toEqual([[1, 2]]);
  expect(pairComplex(new Float32Array([1, 2]), meta([]))).toEqual([1, 2]); // scalar
  expect(pairComplex(null, meta(null))).toBeNull(); // null dataspace
  expect(pairComplex([1, 2], meta([2], H5T_CLASS.FLOAT))).toEqual([1, 2]);
});
