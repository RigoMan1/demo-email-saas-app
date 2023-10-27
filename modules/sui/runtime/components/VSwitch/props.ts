import { makeVInputProps } from '../VInput/props';
import { makeVSelectionControlProps } from '../VSelectionControl/useSelectionControl';
import { propsFactory } from '../../util';

export const makeVSwitchProps = propsFactory(
  {
    loading: {
      type: [Boolean, String],
      default: false,
    },

    ...makeVInputProps(),
    ...makeVSelectionControlProps(),
  },
  'VSwitch'
);