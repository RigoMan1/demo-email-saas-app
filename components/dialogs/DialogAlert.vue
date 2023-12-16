<script setup lang="ts">
import type { Color } from '@/modules/sui/runtime/composables/color';

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    loading?: boolean;
    disabled?: boolean;

    icon?: string;
    iconColor?: Color;

    title?: string;
    text?: string;

    secondaryActionText?: string;
    secondaryActionColor?: Color;

    primaryActionText?: string;
    primaryActionColor?: Color;
  }>(),
  {
    iconColor: 'primary',
    icon: '',

    title: '',
    text: '',

    secondaryActionText: '',
    secondaryActionColor: 'light',

    primaryActionText: '',
    primaryActionColor: 'primary',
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
    class="max-w-[440px]"
  >
    <div
      class="mx-auto w-full rounded-lg bg-white px-4 py-6 text-center shadow-xl sm:px-6"
    >
      <VAvatar
        size="lg"
        variant="tonal"
        :color="iconColor"
        :icon="icon"
      >
        <VProgressCircular
          color="primary"
          indeterminate
        />
      </VAvatar>

      <v-heading-3 class="mt-5">{{ title }}</v-heading-3>
      <v-text variant="body-2" class="mt-2">{{ text }}</v-text>

      <div class="mt-8">
        <slot />
      </div>

      <div class="mt-8 flex space-x-3">
        <slot name="actions">
          <v-button
            v-if="secondaryActionText"
            variant="outlined"
            :color="secondaryActionColor"
            :text="secondaryActionText"
            block
            @click="emit('click:secondary-action')"
          />
          <v-button
            v-if="primaryActionText"
            :text="primaryActionText"
            :color="primaryActionColor"
            block
            :loading="loading"
            :disabled="disabled"
            @click="emit('click:primary-action')"
          />
        </slot>
      </div>
    </div>
  </v-dialog>
</template>
