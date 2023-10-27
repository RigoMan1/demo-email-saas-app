<script setup lang="ts">
// Composables
import { VItemGroupSymbol } from './VItemGroup.vue';
import { makeGroupItemProps, useGroupItem } from '../../composables/group';

defineOptions({ name: 'VItem' });

const props = defineProps(makeGroupItemProps());

defineEmits<{
  (e: 'group:selected', val: { value: boolean }): boolean;
}>();

const { isSelected, select, toggle, selectedClass, value, disabled } =
  // @ts-ignore
  useGroupItem(props, VItemGroupSymbol);
</script>

<template>
  <slot
    :is-selected="isSelected"
    :selected-class="selectedClass"
    :select="select"
    :toggle="toggle"
    :value="value"
    :disabled="disabled"
  />
</template>
