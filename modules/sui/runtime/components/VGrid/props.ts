import type { PropType } from 'vue';
import { makeTagProps } from '../../composables/tag';
import { propsFactory } from '../../util';

export const makeVGridProps = propsFactory({
  noGutters: Boolean,
  rows: {
    type: [Number, String],
    default: 1,
  },
  cols: {
    type: [Number, String],
    default: 12,
  },
  flow: {
    type: String as PropType<'row' | 'col' | 'row-dense' | 'col-dense'>,
    default: 'row',
  },
  ...makeTagProps(),
}, 'VGrid')


export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type GridObject = {
  [key in Breakpoint]?: string | number | boolean;
} & {
  base?: string | number | boolean;
};

export const makeVCellProps = propsFactory({
  // flow: row
  spanX: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  startX: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  endX: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  // flow: col
  spanY: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  startY: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  endY: {
    type: [String, Number, Object] as PropType<GridObject | string | number>,
    default: undefined,
  },
  ...makeTagProps(),
}, 'VCell');