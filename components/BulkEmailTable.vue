<script setup lang="ts">
import type { EmailSchema, EmailReason } from '@/stores/useBulkEmailStore';
import { emailStatusColors } from '@/stores/useBulkEmailStore';
import { Ripple as vRipple } from '@/modules/sui/runtime/directives/ripple';

const props = defineProps<{
  emails: EmailSchema[];
}>();

const { dialogs, openDialog, closeDialog } = useDialogManager({
  emailData: false,
});

const tableHeaders = [
  {
    label: 'Email',
    key: 'email',
    width: '60%',
  },
  {
    label: '',
    key: 'icon',
    width: '20%',
  },
  {
    label: 'Reason',
    key: 'reason',
    width: '10%',
  },
  {
    label: 'Score',
    key: 'score',
    width: '0%',
  },
  {
    label: 'Status',
    key: 'status',
    width: '10%',
  },
];

const activeFilter = ref('all emails');
const filteredEmails = computed(() => {
  if (activeFilter.value === 'all emails') {
    return props.emails;
  } else {
    return props.emails.filter((email) => email.status === activeFilter.value);
  }
});

const iconMap: Record<string, string> = {
  free: 'i-heroicons-solid-currency-dollar',
  role: 'i-heroicons-solid-user-circle',
  disposable: 'i-heroicons-solid-trash',
  accept_all: 'i-heroicons-solid-arrow-down-tray',
};

const reasonLabelsMap: Record<EmailReason, string> = {
  accepted_domain: 'Accepted Domain',
  accepted_email: 'Accepted Email',
  low_quality: 'Low Quality',
  rejected_domain: 'Rejected Domain',
  rejected_email: 'Rejected Email',
};

const activeRow = ref<EmailSchema>();
function handleRowClick(email: EmailSchema) {
  activeRow.value = email;
  openDialog('emailData');
}

function clearActiveRow() {
  setTimeout(() => {
    activeRow.value = undefined;
  }, 300);
}
</script>

<template>
  <div>
    <dialog-bulk-email-table-row
      v-model="dialogs.emailData"
      :email="activeRow || ({} as EmailSchema)"
      @close="
        closeDialog('emailData');
        clearActiveRow();
      "
    />

    <div class="flex items-center">
      <v-heading-2>Emails</v-heading-2>
      <div class="flex-1" />

      <bulk-email-table-filter
        v-model="activeFilter"
        :emails="props.emails"
      />
    </div>

    <table class="mt-8 min-w-full">
      <table-head :headers="tableHeaders" />

      <tbody class="mt-1 divide-y divide-gray-200 bg-white">
        <tr
          v-for="(item, index) in filteredEmails"
          :key="index"
          v-ripple
          class="h-14 w-full cursor-pointer hover:bg-gray-100"
          @click="handleRowClick(item)"
        >
          <td>
            <v-text>{{ item.email }}</v-text>
          </td>

          <td class="space-x-3 whitespace-nowrap text-right">
            <div
              v-for="reason in ['free', 'role', 'disposable', 'accept_all']"
              :key="reason"
              class="inline-block"
            >
              <v-icon
                v-if="reason"
                class="text-gray-300"
                :name="iconMap[reason]"
              />

              <v-tooltip
                activator="parent"
                location="top center"
              >
                <div
                  v-if="reason === 'free'"
                  class="v-tooltip__content"
                >
                  <v-heading-3 class="text-white"> Free </v-heading-3>
                  <v-text class="mt-2">
                    Free means that this email is using a free email service
                    like Gmail or Yahoo.
                  </v-text>
                </div>

                <div
                  v-if="reason === 'role'"
                  class="v-tooltip__content"
                >
                  <v-heading-3 class="text-white"> Role </v-heading-3>
                  <v-text class="mt-2">
                    Role means this email address has a format like: admin@,
                    sales@, etc. Emails sent to these addressees get much lower
                    engagement and can sometimes hurt your deliverability. We
                    suggest you avoid sending to these emails.
                  </v-text>
                </div>

                <div
                  v-if="reason === 'disposable'"
                  class="v-tooltip__content"
                >
                  <v-heading-3 class="text-white"> Disposable </v-heading-3>
                  <v-text class="mt-2">
                    These emails belong to domains that are known for providing
                    temporary or disposable email addresses. We suggest you
                    avoid sending to these emails.
                  </v-text>
                </div>

                <div
                  v-if="reason === 'accept_all'"
                  class="v-tooltip__content"
                >
                  <v-heading-3 class="text-white"> Accept-all </v-heading-3>
                  <v-text class="mt-2">
                    Accept-all inboxes accept all incoming emails to the domain
                    - even if the email address doesn’t exist. We suggest you
                    avoid sending to these emails.
                  </v-text>
                </div>
              </v-tooltip>
            </div>
          </td>

          <td>
            <v-chip
              class="ml-3 !capitalize"
              color="light"
              label
            >
              {{ reasonLabelsMap[item.reason] }}
            </v-chip>
          </td>
          <td class="text-center">
            <v-chip
              :color="emailStatusColors[item.status]"
              scale="2rem"
              class="!text-sm !font-semibold"
            >
              {{ item.score }}
            </v-chip>
          </td>
          <td>
            <v-chip :color="emailStatusColors[item.status]">
              {{ item.status }}
              <template #tooltip>
                <v-text v-if="item.status === 'deliverable'">
                  <span class="font-bold">Deliverable</span> means that the
                  inbox exists and is safe to send to.
                </v-text>
                <v-text v-if="item.status === 'undeliverable'">
                  <span class="font-bold">Undeliverable</span> inboxes are
                  highly likely to bounce, so you should not send any emails to
                  them.
                </v-text>
                <v-text v-if="item.status === 'risky'">
                  <span class="font-bold">Risky</span> means that the inbox
                  probably exists, but has a higher risk of bouncing or is
                  likely to have lower engagement than deliverable emails.
                </v-text>
                <div v-if="item.status === 'unknown'">
                  <v-text>
                    <span class="font-bold"> Unknown</span>
                    means that we were unable to verify the email.
                  </v-text>

                  <v-text class="mt-2">
                    This can happen for a variety of reasons, and some inbox
                    providers are configured in a way that makes email
                    verification impossible.
                  </v-text>

                  <v-text class="mt-2">
                    Unknown results don’t count against your credit balance.
                  </v-text>
                </div>
              </template>
            </v-chip>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
td {
  /* border: 1px solid red; */
}
</style>
