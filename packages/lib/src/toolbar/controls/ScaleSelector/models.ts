import { ScaleType } from '@h5web/shared/vis-models';
import { type IconType } from 'react-icons';
import { MdFilterList, MdFlare, MdSort } from 'react-icons/md';

import MdGraphicEqRotated from './MdGraphicEqRotated';
import SqrtIcon from './SqrtIcon';

interface ScaleOption {
  label: string;
  Icon: IconType;
  description?: string;
}

export const SCALE_OPTIONS: Record<ScaleType, ScaleOption> = {
  [ScaleType.Linear]: { label: 'Linear', Icon: MdSort },
  [ScaleType.Log]: {
    label: 'Log',
    Icon: MdFilterList,
    description: 'Base 10 logarithm',
  },
  [ScaleType.SymLog]: {
    label: 'SymLog',
    Icon: MdGraphicEqRotated,
    description: 'Symmetric logarithm (base 10), linear within [-1, 1]',
  },
  [ScaleType.Sqrt]: { label: 'Square root', Icon: SqrtIcon },
  [ScaleType.Gamma]: { label: 'Gamma', Icon: MdFlare },
};
