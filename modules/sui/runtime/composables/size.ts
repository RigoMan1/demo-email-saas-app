// Utilities
import type { PropType } from 'vue'
import { convertToUnit, destructComputed, getCurrentInstanceName, propsFactory } from '../util'

// Types
const predefinedSizes = ['xs', 'sm', 'base', 'lg', 'xl', null] as const

type PredefinedSizes = typeof predefinedSizes[number]
export interface SizeProps {
  size?: PredefinedSizes
  scale?: string | number
}

// Composables
export const makeSizeProps = propsFactory({
  size: {
    type: String as PropType<PredefinedSizes>,
    default: 'base',
  },
  scale: {
    type: [String, Number],
    default: undefined,
  },
}, 'size')

export function useSize(
  props: SizeProps,
  name = getCurrentInstanceName(),
) {
  return destructComputed(() => {
    let sizeClasses
    let sizeStyles
    if (props.scale) {
      sizeStyles = {
        width: convertToUnit(props.scale),
        height: convertToUnit(props.scale),
      }
    }
    else if (props.size) {
      sizeClasses = `${name}--size-${props.size}`
    }
    return { sizeClasses, sizeStyles }
  })
}

