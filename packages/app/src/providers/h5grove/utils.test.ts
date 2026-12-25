import { H5T_CSET, H5T_ORDER, H5T_STR } from '@h5web/shared/h5t';
import {
  arrayType,
  bitfieldType,
  boolType,
  compoundType,
  cplxType,
  enumType,
  floatType,
  intType,
  opaqueType,
  referenceType,
  strType,
  timeType,
  unknownType,
  vlenType,
} from '@h5web/shared/hdf5-utils';
import { describe, expect, it } from 'vitest';

import { type H5GroveType } from './models';
import { parseDType, restoreNaN } from './utils';

describe('parseDType', () => {
  it('should convert integer types', () => {
    expect(parseDType({ class: 0, size: 1, order: 0, sign: 1 })).toStrictEqual(
      intType(true, 8, H5T_ORDER.LE),
    );
    expect(parseDType({ class: 0, size: 8, order: 1, sign: 0 })).toStrictEqual(
      intType(false, 64, H5T_ORDER.BE),
    );
  });

  it('should convert float types', () => {
    expect(parseDType({ class: 1, size: 4, order: 0 })).toStrictEqual(
      floatType(32, H5T_ORDER.LE),
    );
    expect(parseDType({ class: 1, size: 8, order: 1 })).toStrictEqual(
      floatType(64, H5T_ORDER.BE),
    );
  });

  it('should convert string types', () => {
    expect(
      parseDType({ class: 3, size: 6, cset: 0, strPad: 0, vlen: false }),
    ).toStrictEqual(strType(H5T_CSET.ASCII, undefined, 6));
    expect(
      parseDType({ class: 3, size: 6, cset: 0, strPad: 0, vlen: true }),
    ).toStrictEqual(strType(H5T_CSET.ASCII));
    expect(
      parseDType({ class: 3, size: 6, cset: 1, strPad: 1, vlen: false }),
    ).toStrictEqual(strType(H5T_CSET.UTF8, H5T_STR.NULLPAD, 6));
    expect(
      parseDType({ class: 3, size: 6, cset: 1, strPad: 0, vlen: true }),
    ).toStrictEqual(strType(H5T_CSET.UTF8));
  });

  it('should convert compound and complex types', () => {
    expect(
      parseDType({
        class: 6,
        size: 4,
        members: [{ name: 'foo', class: 1, size: 4, order: 0 }],
      }),
    ).toStrictEqual(compoundType([['foo', floatType()]]));

    expect(
      parseDType({
        class: 6,
        size: 8,
        members: [
          { name: 'r', class: 1, size: 4, order: 0 },
          { name: 'i', class: 1, size: 4, order: 0 },
        ],
      }),
    ).toStrictEqual(cplxType(floatType(), floatType()));
  });

  it('should convert enum and boolean types', () => {
    expect(
      parseDType({
        class: 8,
        size: 8,
        base: { class: 0, size: 4, order: 0, sign: 0 },
        members: { FOO: 41, BAR: 42 },
      }),
    ).toStrictEqual(enumType(intType(false), { FOO: 41, BAR: 42 }));

    expect(
      parseDType({
        class: 8,
        size: 2,
        base: { class: 0, size: 1, order: 0, sign: 1 },
        members: { FALSE: 0, TRUE: 1 },
      }),
    ).toStrictEqual(boolType(intType(true, 8)));
  });

  it('should convert vlen type', () => {
    expect(
      parseDType({
        class: 9,
        size: 1,
        base: { class: 1, size: 4, order: 0 },
      }),
    ).toStrictEqual(vlenType(floatType()));
  });

  it('should convert array type', () => {
    expect(
      parseDType({
        class: 10,
        size: 1,
        base: { class: 1, size: 4, order: 0 },
        dims: [2, 3],
      }),
    ).toStrictEqual(arrayType(floatType(), [2, 3]));
  });

  it('should convert other types', () => {
    expect(parseDType({ class: 2, size: 1 })).toStrictEqual(timeType());
    expect(parseDType({ class: 4, size: 1, order: 0 })).toStrictEqual(
      bitfieldType(H5T_ORDER.LE),
    );
    expect(parseDType({ class: 5, size: 1, tag: 'foo' })).toStrictEqual(
      opaqueType('foo'),
    );
    expect(parseDType({ class: 7, size: 1 })).toStrictEqual(referenceType());
  });

  it('should handle unknown types', () => {
    expect(
      parseDType({ class: 100, size: 1 } as unknown as H5GroveType),
    ).toStrictEqual(unknownType());
  });
});

// Values as returned by h5grove with `flatten=true`
describe('restoreNaN', () => {
  const float = floatType(64);
  const compound = compoundType([
    ['int', intType()],
    ['float', float],
    ['str', strType()],
  ]);

  it('should replace `null` with `NaN` in float fields of compound', () => {
    expect(restoreNaN([1, null, 'foo'], compound, true)).toStrictEqual([
      1,
      NaN,
      'foo',
    ]);
    expect(
      restoreNaN(
        [
          [1, null, 'foo'],
          [2, -0, 'bar'],
        ],
        compound,
        false,
      ),
    ).toStrictEqual([
      [1, NaN, 'foo'],
      [2, -0, 'bar'],
    ]);
  });

  it('should ignore other fields', () => {
    expect(restoreNaN([null, null, null], compound, true)).toStrictEqual([
      null,
      NaN,
      null,
    ]);
    expect(restoreNaN([null], strType(), false)).toStrictEqual([null]);
  });

  it('should support complex', () => {
    const cplx = cplxType(float);
    expect(restoreNaN([1, null], cplx, true)).toStrictEqual([1, NaN]);
    expect(restoreNaN([[null, 1]], cplx, false)).toStrictEqual([[NaN, 1]]);
  });

  it('should support vlen', () => {
    const vlen = vlenType(float);
    expect(restoreNaN([null], vlen, true)).toStrictEqual([NaN]);
    expect(restoreNaN([[1, null], [null]], vlen, false)).toStrictEqual([
      [1, NaN],
      [NaN],
    ]);
  });

  it('should support array types, which h5grove flattens', () => {
    const floats = arrayType(float, [2, 2]);
    expect(restoreNaN([1, null, null, 4], floats, true)).toStrictEqual([
      1,
      NaN,
      NaN,
      4,
    ]);

    const compounds = arrayType(compoundType([['x', float]]), [2]);
    expect(restoreNaN([[1], [null]], compounds, true)).toStrictEqual([
      [1],
      [NaN],
    ]);
    expect(restoreNaN([[1], [null]], compounds, false)).toStrictEqual([
      [1],
      [NaN],
    ]);
  });

  it('should support array types in compound, which remain nested', () => {
    const nested = compoundType([['arr', arrayType(float, [2, 2])]]);
    const value = [
      [
        [1, null],
        [null, 4],
      ],
    ];
    expect(restoreNaN(value, nested, true)).toStrictEqual([
      [
        [1, NaN],
        [NaN, 4],
      ],
    ]);
  });
});
