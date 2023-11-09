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
    class="v-text-field"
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

    <template #prepend>
      <slot name="prependOuter" />
    </template>

    <input
      v-model.lazy="value"
      class="v-text-field__input"
      :name="name"
      :placeholder="placeholder"
      v-bind="$attrs"
    />

    <template #append>
      <slot name="appendOuter" />
    </template>
  </VInput>
</template>
