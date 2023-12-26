<script setup lang="ts">
const props = defineProps<{
  title?: string;
  text?: string;
  buttonText?: string;
  buttonIcon?: string;
}>();

const slots = useSlots();
const hasTitle = computed(() => !!slots.title || !!props.title);
const hasText = computed(() => !!slots.default || !!props.text);
const hasButton = computed(() => !!slots.button || !!props.buttonText);

const emit = defineEmits(['clickButton']);
</script>

<template>
  <div class="mx-auto max-w-[43.5rem] rounded-[20px] bg-white p-14 shadow-md">
    <v-heading-1 v-if="hasTitle">
      <slot name="title">{{ props.title }}</slot>
    </v-heading-1>
    <v-text
      v-if="hasText"
      class="mt-5"
    >
      <slot>{{ props.text }}</slot>
    </v-text>
    <v-button
      v-if="hasButton"
      class="mt-8"
      :prepend-icon="buttonIcon"
      :text="buttonText"
      size="lg"
      @click="emit('clickButton')"
    />
  </div>
</template>
