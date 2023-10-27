// Utilities
import { computed, unref } from 'vue'
import { getCurrentInstanceName, propsFactory } from '../util'

// Types
import type { PropType } from 'vue'
import type { MaybeRef } from '../util'

export const allowedVariants = [
  'filled',
  'outlined',
  'text',
  'tonal',
  'link',
  null
] as const

export type Variant = typeof allowedVariants[number]

export interface VariantProps {
  variant: Variant
}

export const makeVariantProps = propsFactory({
  variant: {
    type: String as PropType<Variant>,
    default: 'filled',
    validator: (v: any) => allowedVariants.includes(v),
  },
}, 'variant')

export function useVariant(
  props: MaybeRef<VariantProps>,
  name = getCurrentInstanceName(),
) {
  const variantClasses = computed(() => {
    const { variant } = unref(props)
    if (!variant) return []
    return `${name}--variant-${variant}`
  })

  return { variantClasses }
}