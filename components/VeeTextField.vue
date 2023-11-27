<script setup lang="ts">
import { makeVInputProps } from '@/modules/sui/runtime/components/VInput/props';

const props = defineProps({
  ...makeVInputProps(),
  name: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  class: {
    type: String,
    default: '',
  },
});

const { value, errorMessage, validate } = useField(() => props.name);

const hasBlurred = ref(false);

const handleBlur = () => {
  hasBlurred.value = true;
  validate();
};
</script>

<template>
  <VInput
    class="v-text-field"
    :error-messages="hasBlurred ? errorMessage : ''"
    :label="label"
    :class="props.class"
  >
    <template
      v-if="$slots.labelHint"
      #labelHint
    >
      <slot name="labelHint" />
    </template>

    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>

    <template
      v-if="$slots.prependOuter"
      #prepend
    >
      <slot name="prependOuter" />
    </template>

    <template #default>
      <input
        v-model="value"
        class="v-text-field__input"
        :name="name"
        :placeholder="placeholder"
        v-bind="$attrs"
        @blur="handleBlur"
      />
    </template>

    <template
      v-if="$slots.appendOuter"
      #append
    >
      <slot name="appendOuter" />
    </template>
  </VInput>
</template>
