<script setup lang="ts">
import type { Color } from '@/modules/sui/runtime/composables/color';

const props = withDefaults(
  defineProps<{
    modelValue: boolean;

    color: Color;

    icon?: string;

    title?: string;
    text?: string;

    primaryActionText?: string;
    secondaryActionText?: string;
  }>(),
  {
    color: 'primary',
    icon: '',

    title: '',
    text: '',

    primaryActionText: '',
    secondaryActionText: '',
  }
);

const emit = defineEmits([
  'click:secondary-action',
  'click:primary-action',
  'update:modelValue',
]);

const dialog = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});
</script>

<template>
  <v-dialog
    v-model="dialog"
    persistent
    class="w-[460px]"
  >
    <div class="mx-auto w-full rounded-lg bg-white p-6 text-center shadow-xl">
      <VAvatar
        size="lg"
        class="bg-primary-600 bg-opacity-20 text-primary-600"
        :icon="icon"
      >
        <VProgressCircular
          color="primary"
          indeterminate
        />
      </VAvatar>

      <v-heading-2 class="mt-4">{{ title }}</v-heading-2>
      <v-text class="mt-2">{{ text }}</v-text>
      <slot />

      <div class="mt-8 flex space-x-3">
        <slot name="actions">
          <v-button
            v-if="secondaryActionText"
            variant="outlined"
            color="light"
            :text="secondaryActionText"
            block
            @click="emit('click:secondary-action')"
          />
          <v-button
            v-if="primaryActionText"
            :text="primaryActionText"
            :color="color"
            block
            @click="emit('click:primary-action')"
          />
        </slot>
      </div>
    </div>
  </v-dialog>
</template>
