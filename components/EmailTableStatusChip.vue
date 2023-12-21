<script setup lang="ts">
defineProps<{
  status: EmailStatus;
}>();
</script>

<template>
  <v-chip :color="emailStatusColors[status]">
    {{ status }}
    <template #tooltip>
      <v-text v-if="status === 'deliverable'">
        <span class="font-bold">Deliverable</span> means that the inbox exists
        and is safe to send to.
      </v-text>
      <v-text v-if="status === 'undeliverable'">
        <span class="font-bold">Undeliverable</span> inboxes are highly likely
        to bounce, so you should not send any emails to them.
      </v-text>
      <v-text v-if="status === 'risky'">
        <span class="font-bold">Risky</span> means that the inbox probably
        exists, but has a higher risk of bouncing or is likely to have lower
        engagement than deliverable emails.
      </v-text>
      <div v-if="status === 'unknown'">
        <v-text>
          <span class="font-bold"> Unknown</span>
          means that we were unable to verify the email.
        </v-text>

        <v-text class="mt-2">
          This can happen for a variety of reasons, and some inbox providers are
          configured in a way that makes email verification impossible.
        </v-text>

        <v-text class="mt-2">
          Unknown results don’t count against your credit balance.
        </v-text>
      </div>
    </template>
  </v-chip>
</template>
