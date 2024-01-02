<script setup lang="ts">
import {} from '~/modules/sui/runtime/components/VIcon/VIcon.vue';

defineProps<{
  attribute: string;
  chip?: boolean;
}>();

const iconMap: Record<string, string> = {
  free: 'i-heroicons-solid-currency-dollar',
  role: 'i-heroicons-solid-user-circle',
  disposable: 'i-heroicons-solid-trash',
  accept_all: 'i-heroicons-solid-arrow-down-tray',
};

const tooltipVisible = ref(false);
</script>

<template>
  <div>
    <v-icon
      v-if="attribute && !chip"
      :name="iconMap[attribute]"
      @mouseover="tooltipVisible = true"
      @mouseleave="tooltipVisible = false"
    />

    <v-chip
      v-if="attribute && chip"
      :text="attribute.replace('_', '-')"
      color="light"
    />

    <v-tooltip
      activator="parent"
      location="top center"
    >
      <div
        v-if="attribute === 'free'"
        class="v-tooltip__content"
      >
        <v-heading-3 class="text-[#D7D5DE]"> Free </v-heading-3>
        <v-text class="mt-2">
          Free means that this email is using a free email service like Gmail or
          Yahoo.
        </v-text>
      </div>

      <div
        v-if="attribute === 'role'"
        class="v-tooltip__content"
      >
        <v-heading-3 class="text-[#D7D5DE]"> Role </v-heading-3>
        <v-text class="mt-2">
          Role means this email address has a format like: admin@, sales@, etc.
          Emails sent to these addressees get much lower engagement and can
          sometimes hurt your deliverability. We suggest you avoid sending to
          these emails.
        </v-text>
      </div>

      <div
        v-if="attribute === 'disposable'"
        class="v-tooltip__content"
      >
        <v-heading-3 class="text-[#D7D5DE]"> Disposable </v-heading-3>
        <v-text class="mt-2">
          These emails belong to domains that are known for providing temporary
          or disposable email addresses. We suggest you avoid sending to these
          emails.
        </v-text>
      </div>

      <div
        v-if="attribute === 'accept_all'"
        class="v-tooltip__content"
      >
        <v-heading-3 class="text-[#D7D5DE]"> Accept-all </v-heading-3>
        <v-text class="mt-2">
          Accept-all inboxes accept all incoming emails to the domain - even if
          the email address doesn’t exist. We suggest you avoid sending to these
          emails.
        </v-text>
      </div>
    </v-tooltip>
  </div>
</template>
