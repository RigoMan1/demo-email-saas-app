<script setup lang="ts">
import { makeVOtpInputProps } from '@/modules/sui/runtime/components/VOtpInput/VOtpInput';

const props = defineProps({
  ...makeVOtpInputProps(),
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
    <VOtpInput
      v-model="value"
      :name="name"
      v-bind="$attrs"
    />
  </VInput>
</template>
