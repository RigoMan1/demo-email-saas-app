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

const { value, errorMessage } = useField(() => props.name);
</script>

<template>
  <VInput
    :error-messages="errorMessage"
    :label="label"
    :class="props.class"
  >
    <template
      v-if="$slots.labelHint"
      #labelHint
    >
      <slot name="labelHint" />
    </template>

    <input
      v-model.lazy="value"
      class="v-text-field outline-none focus:border-primary-600"
      :name="name"
      :placeholder="placeholder"
      v-bind="$attrs"
    />
  </VInput>
</template>
