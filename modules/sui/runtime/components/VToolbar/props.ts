import { propsFactory } from '../../util';
import { makeTagProps } from '../../composables/tag';


export const makeVToolbarProps = propsFactory(
  {
    absolute: Boolean,
    height: {
      type: [Number, String],
      default: 64,
    },
    image: String,
    ...makeTagProps(),
  },
  'VToolbar'
);
