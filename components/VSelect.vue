<script setup lang="ts">
import { ref, defineProps } from 'vue';
import {
  Listbox,
  ListboxButton,
  ListboxLabel,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/vue';

interface VSelectProps {
  items: any[];
  itemText: string;
  itemValue: string;
  initialValue: any;
  label: string;
}

const props = withDefaults(defineProps<VSelectProps>(), {
  itemText: 'name',
  itemValue: 'id',
});

const selected = ref(props.initialValue ?? props.items[0]);

const vSelectButton = ref(null);
</script>

<template>
  <div class="dropdown-container v-select">
    <Listbox
      v-slot="{ open }"
      v-model="selected"
    >
      <!-- label -->
      <ListboxLabel v-if="$slots.label">
        <slot name="label" />
      </ListboxLabel>

      <ListboxLabel
        v-if="!$slots.label && props.label"
        class="listbox-label mb-1 block text-[#344054]"
      >
        <v-text
          tag="span"
          variant="subtitle-2"
          class="label-text"
        >
          {{ props.label }}
        </v-text>
      </ListboxLabel>
      <!-- dropdown button -->
      <div class="relative">
        <ListboxButton
          ref="vSelectButton"
          class="v-select__button rounded-md"
          :class="{ 'rounded-b-none': open }"
        >
          <slot
            name="dropdown-button"
            :selected-item="selected"
          >
            {{ selected[props.itemText] }}
          </slot>

          <v-icon
            name="i-heroicons-solid-chevron-down"
            class="mr-3"
          />
        </ListboxButton>
        <!-- options menu -->
        <transition name="dropdown-transition">
          <ListboxOptions
            class="absolute z-10 -mt-0.5 max-h-60 w-full origin-top overflow-auto rounded-b-md border-2 bg-white"
          >
            <ListboxOption
              v-for="item in props.items"
              :key="item[props.itemValue]"
              :value="item"
              class="relative"
            >
              <template #default="{ active, selected }">
                <li
                  :class="[
                    { 'bg-[#EDEFF2]': active },
                    { 'text-primary-500': selected },
                  ]"
                  class="m-2 flex cursor-pointer select-none items-center gap-2 rounded px-2 py-2.5"
                >
                  <slot
                    name="menu-option"
                    :item="item"
                    :selected="selected"
                  >
                    <span>{{ item[props.itemText] }}</span>
                  </slot>

                  <span
                    class="absolute inset-y-0 right-2 flex items-center pr-3"
                  >
                    <v-icon
                      v-if="selected"
                      name="i-heroicons-solid-check"
                      class="justify-self-end text-primary-500"
                    />
                  </span>
                </li>
              </template>
            </ListboxOption>

            <li class="m-2">
              <slot name="footer" />
            </li>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>
  </div>
</template>

<style scoped>
.v-select__button {
  @apply w-full py-2.5 pl-3 text-sm leading-5 text-gray-900 shadow-sm focus:ring-0;
  @apply inline-flex items-center justify-between gap-2 self-stretch border-2 bg-white;
  @apply shrink grow basis-0 text-base font-normal leading-normal text-gray-500;
  @apply outline-none focus:border-primary-600;
}
</style>
