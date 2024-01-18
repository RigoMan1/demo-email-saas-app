<script setup lang="ts">
import { ref, computed, defineProps } from 'vue';
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
  ComboboxLabel,
} from '@headlessui/vue';

interface VComboboxProps {
  items: any[];
  itemText?: string;
  itemValue?: string;
  initialValue?: any;
  label?: string;
  disabled?: boolean;
  dense?: boolean;
}

const props = withDefaults(defineProps<VComboboxProps>(), {
  itemText: 'name',
  itemValue: 'id',
  initialValue: null,
  label: '',
});

const selected = defineModel<any>();

const query = ref('');
const filteredItems = computed(() =>
  query.value === ''
    ? props.items
    : props.items.filter((item: any) =>
        item[props.itemText]
          .toLowerCase()
          .replace(/\s+/g, '')
          .includes(query.value.toLowerCase().replace(/\s+/g, ''))
      )
);
</script>

<template>
  <div
    class="dropdown-container v-combobox"
    :class="{
      'pointer-events-none opacity-40': props.disabled,
    }"
  >
    <Combobox v-model="selected">
      <combobox-label
        v-if="props.label"
        class="combobox-label mb-1 block text-[#344054]"
      >
        <v-text
          tag="span"
          variant="subtitle-2"
          class="label-text"
        >
          {{ props.label }}
        </v-text>
      </combobox-label>
      <div class="relative">
        <div class="v-combobox__input-container flex items-center">
          <div
            v-if="$slots.prepend"
            class="v-combobox__prepend"
          >
            <slot
              name="prepend"
              :selected-item="selected"
            />
          </div>

          <ComboboxInput
            class="v-combobox__input"
            :display-value="(item: any) => item[props.itemText]"
            @change="query = $event.target.value"
          />

          <ComboboxButton class="v-combobox__append">
            <v-icon name="i-heroicons-solid-chevron-down" />
          </ComboboxButton>
        </div>
        <transition name="dropdown-transition">
          <ComboboxOptions
            class="absolute z-10 mt-2 max-h-60 w-full origin-top overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none"
          >
            <div
              v-if="filteredItems.length === 0 && query !== ''"
              class="relative cursor-default select-none px-4 py-2"
            >
              Nothing found.
            </div>
            <ComboboxOption
              v-for="item in filteredItems"
              :key="item.id"
              v-slot="{ selected, active }"
              as="template"
              :value="item"
            >
              <li
                class="relative m-1 flex cursor-default select-none items-center gap-2 rounded"
                :class="[
                  { 'bg-[#F4F4FD]': active },
                  { 'font-medium text-primary-500': selected },
                  { 'p-2': !dense },
                  { 'px-2 py-1': dense },
                ]"
              >
                <slot
                  name="option-prepend"
                  :item="item"
                />

                <span class="block truncate">
                  {{ item[props.itemText] }}
                </span>

                <span class="absolute inset-y-0 right-2 flex items-center">
                  <v-icon
                    v-if="selected"
                    name="i-heroicons-solid-check"
                    class="justify-self-end text-primary-500"
                  />
                </span>
              </li>
            </ComboboxOption>
          </ComboboxOptions>
        </transition>
      </div>
    </Combobox>
  </div>
</template>

<style scoped>
.v-combobox__input {
  @apply pl-3;
  @apply w-full py-2 leading-5 text-gray-900 shadow-sm focus:ring-0;
  @apply inline-flex items-center justify-start gap-2 self-stretch rounded-lg border-2 bg-white py-2;
  @apply shrink grow basis-0 text-base font-normal leading-normal text-gray-500;
  @apply outline-none focus:border-primary-600;
}

.v-combobox:has(.v-combobox__prepend) .v-combobox__input {
  @apply pl-12;
}

.v-combobox:has(.v-combobox__append) .v-combobox__input {
  @apply pr-8;
}

.v-combobox__append {
  @apply absolute inset-y-0 right-0 flex items-center pr-3;
}

.v-combobox__prepend {
  @apply absolute inset-y-0 left-0 flex items-center pl-3;
}
</style>
