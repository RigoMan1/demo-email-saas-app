<script setup lang="ts">
import type { EmailSchema } from '@/stores/useBulkEmailStore';
import { emailStatusColors } from '@/stores/useBulkEmailStore';

defineProps<{ email: EmailSchema }>();

const emit = defineEmits(['close']);
</script>

<template>
  <v-dialog class="max-w-[500px]">
    <div class="mx-auto w-full divide-y rounded-lg bg-white shadow-xl">
      <!-- email -->
      <div class="flex items-center p-4">
        <v-avatar icon="i-heroicons-solid-at-symbol" />
        <v-heading-4 class="ml-3 truncate text-[#101828]">{{
          email?.email
        }}</v-heading-4>
        <div class="flex-1" />
        <v-button
          icon="i-heroicons-x-mark"
          color="light"
          variant="text"
          size="xl"
          @click="emit('close')"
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
        <!-- <v-chip
          :text="email?.status"
          :color="emailStatusColors[email?.status]"
        /> -->
        <email-table-status-chip :status="email?.status" />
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

      <!-- attributes -->
      <div
        v-for="(attribute, index) in [
          'free',
          'role',
          'disposable',
          'accept_all',
        ]"
        :key="index"
        class="row"
      >
        <email-table-attribute-icon
          class="text-gray-400"
          :attribute="attribute"
        />

        <v-text
          class="ml-2"
          variant="subtitle-1"
        >
          {{ attribute.charAt(0).toUpperCase() + attribute.slice(1) }}
        </v-text>

        <div class="flex-1" />
        <v-chip
          :text="email[attribute] ? 'Yes' : 'No'"
          color="light"
        />
      </div>
    </div>
  </v-dialog>
</template>

<style scoped>
.row {
  @apply flex items-center whitespace-nowrap px-6 py-3;
}

.row .v-icon {
  @apply text-gray-400;
}
</style>
