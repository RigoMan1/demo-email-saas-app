import { propsFactory } from '../../util';
import { makeTagProps } from '../../composables/tag';
import { makeGroupProps } from '../../composables/group';


export const makeVItemGroupProps = propsFactory(
  {
    ...makeGroupProps({
      selectedClass: 'v-item--selected',
    }),
    ...makeTagProps(),
  },
  'VItemGroup'
);
