<script setup lang="ts">
import type { EmailSchema } from '@/stores/useListStore';
import { emailStatusColors } from '@/stores/useListStore';

const props = defineProps<{
  modelValue: boolean;
  email: EmailSchema;
}>();

const emit = defineEmits(['update:modelValue']);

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
    class="max-w-[500px]"
  >
    <div class="mx-auto w-full divide-y rounded-lg bg-white shadow-xl">
      <!-- email -->
      <div class="flex items-center px-8 py-4">
        <v-avatar icon="i-heroicons-solid-at-symbol" />
        <v-heading-2 class="ml-3 truncate">{{ email?.email }}</v-heading-2>
        <div class="flex-1" />
        <v-button
          icon="i-heroicons-x-mark"
          color="light"
          variant="text"
          @click="dialog = false"
        />
      </div>

      <!-- status -->
      <div class="row">
        <v-icon name="i-heroicons-solid-information-circle" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Status
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.status"
          :color="emailStatusColors[email?.status]"
        />
      </div>

      <!-- reason -->
      <div class="row">
        <v-icon name="i-heroicons-solid-question-mark-circle" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Reason
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.reason"
          color="light"
        />
      </div>

      <!-- score -->
      <div class="row">
        <v-icon name="i-heroicons-solid-star" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Score
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.score"
          :color="emailStatusColors[email?.status]"
        />
      </div>

      <!-- domain -->
      <div class="row">
        <v-icon name="i-heroicons-solid-globe-alt" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Domain
        </v-text>

        <div class="flex-1" />

        <v-text>{{ email?.domain }}</v-text>
      </div>

      <!-- smtp provider -->
      <div class="row">
        <v-icon name="i-heroicons-solid-server-stack" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          SMTP Provider
        </v-text>

        <div class="flex-1" />

        <v-text>{{ email?.smtp_provider }}</v-text>
      </div>

      <!-- mx record -->
      <div class="row">
        <v-icon name="i-heroicons-solid-identification" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          MX Record
        </v-text>

        <div class="flex-1" />
        <v-text>{{ email?.mx_record }}</v-text>
      </div>

      <!-- free -->
      <div class="row">
        <v-icon name="i-heroicons-solid-currency-dollar" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Free
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.free ? 'Yes' : 'No'"
          color="light"
        />
      </div>

      <!-- role -->
      <div class="row">
        <v-icon name="i-heroicons-solid-user-circle" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Role
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.role ? 'Yes' : 'No'"
          color="light"
        />
      </div>

      <!-- dispoable -->
      <div class="row">
        <v-icon name="i-heroicons-solid-trash" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Disposable
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.disposable ? 'Yes' : 'No'"
          color="light"
        />
      </div>

      <!-- accept_all -->
      <div class="row">
        <v-icon name="i-heroicons-solid-arrow-down-tray" />
        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          Accept All
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email?.accept_all ? 'Yes' : 'No'"
          color="light"
        />
      </div>
    </div>
  </v-dialog>
</template>

<style scoped>
.row {
  @apply flex items-center whitespace-nowrap px-6 py-4;
}
</style>
