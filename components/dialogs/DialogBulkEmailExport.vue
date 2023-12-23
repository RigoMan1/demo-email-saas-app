<script setup lang="ts">
import {
  emailStatusColors,
  emailStatusValues,
} from '@/stores/useBulkEmailStore';

const emit = defineEmits(['close', 'update:modelValue']);

const options = [
  {
    icon: 'i-heroicons-solid-shield-check',
    title: 'Maximum Deliverability',
    description: 'Includes only deliverable emails',
  },
  {
    icon: 'i-heroicons-solid-paper-airplane',
    title: 'Maximum Reach',
    description: 'Most popular choice for email marketing',
  },
  {
    icon: 'i-heroicons-solid-hand-thumb-down',
    title: 'Only Bad Emails',
    description: 'Includes only undeliverable emails',
  },
  {
    icon: 'i-heroicons-solid-table-cells',
    title: 'Everything',
    description:
      'Includes all emails so you can do your own filtering & analysis',
  },
];
</script>

<template>
  <v-dialog width="813px">
    <div class="overflow-auto rounded-lg bg-white shadow-xl">
      <!-- header -->
      <div class="sticky top-0 z-10 flex items-center bg-white px-8 pt-5">
        <v-heading-2>Select the emails you would like to download</v-heading-2>
        <div class="flex-1" />
        <v-button
          icon="i-heroicons-x-mark"
          size="xl"
          color="light"
          variant="text"
          class="-mr-3"
          @click="emit('close')"
        />
      </div>
      <!-- main -->
      <div class="mt-8 max-h-[15rem] overflow-y-auto px-8 sm:max-h-full">
        <v-item-group>
          <v-grid>
            <v-item
              v-for="option in options"
              v-slot="{ select, isSelected }"
              :key="option.title"
              :value="option"
            >
              <v-cell
                :span-x="{
                  base: 12,
                  sm: 6,
                }"
                class="relative flex h-[7.5rem] cursor-pointer rounded-lg border p-4 hover:bg-gray-100"
                :class="{
                  'border-2 border-primary-600 bg-primary-600 bg-opacity-5':
                    isSelected,
                }"
                @click="select"
              >
                <v-avatar
                  :icon="option.icon"
                  :color="isSelected ? 'primary' : 'light'"
                  variant="tonal"
                  class="-mt-1.5"
                />

                <div class="ml-3">
                  <v-heading-4 class="text-[#101828]">
                    {{ option.title }}
                  </v-heading-4>
                  <v-text class="mt-2 !leading-normal">{{
                    option.description
                  }}</v-text>
                </div>

                <v-icon
                  v-if="isSelected"
                  name="i-heroicons-solid-check-circle"
                  class="!absolute right-3 top-3 text-primary-600"
                />
              </v-cell>
            </v-item>
          </v-grid>
        </v-item-group>
      </div>

      <!-- footer -->
      <div class="mt-10 px-8 pb-10">
        <v-grid>
          <v-cell
            :span-x="{
              base: 12,
              sm: 7,
            }"
          >
            <div class="flex">
              <v-text
                variant="subtitle-1"
                class="w-20"
                >Total:</v-text
              >
              <v-text class="ml-6">
                <span class="font-bold">1,000</span>
                emails
              </v-text>
            </div>
            <div class="mt-2 flex">
              <v-text variant="subtitle-1">Includes:</v-text>
              <div class="ml-6 flex flex-wrap gap-2">
                <email-table-status-chip
                  v-for="status in emailStatusValues.toSpliced(0, 1)"
                  :key="status"
                  :status="status"
                />
                <email-table-attribute-icon
                  v-for="val in ['Free', 'Role', 'Accept-All']"
                  :key="val"
                  :attribute="val.toLowerCase().replace('-', '_')"
                  chip
                />
              </div>
            </div>
          </v-cell>
          <v-cell
            :span-x="{
              base: 12,
              sm: 5,
            }"
            class="flex h-full items-end space-x-3"
          >
            <v-button
              text="Cancel"
              variant="outlined"
              color="light"
              block
              @click="emit('close')"
            />
            <v-button
              text="Export"
              block
            />
          </v-cell>
        </v-grid>
      </div>
    </div>
  </v-dialog>
</template>

<style scoped>
.row {
  @apply flex items-center whitespace-nowrap px-6 py-4;
}
</style>
