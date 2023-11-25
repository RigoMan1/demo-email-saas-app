<script setup lang="ts">
import type { EmailSchema } from '@/stores/useBulkEmailStore';
import { emailStatusColors } from '@/stores/useBulkEmailStore';
import { Ripple as vRipple } from '@/modules/sui/runtime/directives/ripple';

const props = defineProps<{
  emails: EmailSchema[];
}>();

const { dialogs, openDialog, closeDialog, onCloseDialog } = useDialogManager({
  emailData: false,
});

const tableHeaders = ['email', '', 'reason', 'score', 'status'];

const activeFilter = ref('all');
const filteredEmails = computed(() => {
  if (activeFilter.value === 'all') {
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
    <bulk-email-stat-grid />

    <bulk-email-stat-bar
      class="mt-8"
      :percent-values="[25, 25, 20, 20, 10]"
    />

    <v-divider class="my-8 sm:my-16" />

    <div class="flex items-center">
      <v-heading-3>Emails</v-heading-3>
      <div class="flex-1" />

      <bulk-email-table-filter
        v-model="activeFilter"
        :emails="props.emails"
      />
    </div>

    <dialog-bulk-email-table-row
      v-model="dialogs.emailData"
      :email="activeRow || ({} as EmailSchema)"
      @close="
        closeDialog('emailData');
        clearActiveRow();
      "
    />

    <table class="mt-10 block min-w-full overflow-scroll">
      <thead class="bg-gray-100">
        <tr>
          <th
            v-for="header in tableHeaders"
            :key="header"
            scope="col"
            class="w-1/6 px-6 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500 first:w-1/2 first:rounded-l-full last:rounded-r-full"
          >
            {{ header }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200 bg-white">
        <tr
          v-for="(item, index) in filteredEmails"
          :key="index"
          v-ripple
          class="cursor-pointer hover:bg-gray-100"
          @click="handleRowClick(item)"
        >
          <td class="whitespace-nowrap px-6 py-4">
            <v-text>{{ item.email }}</v-text>
          </td>

          <td class="space-x-4 whitespace-nowrap py-4 text-right">
            <div
              v-for="reason in ['free', 'role', 'disposable', 'accept_all']"
              :key="reason"
              class="inline-block"
            >
              <v-icon
                v-if="reason"
                class="text-gray-400"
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

          <td class="whitespace-nowrap px-6 py-4">
            <v-chip
              class="!capitalize"
              color="light"
              label
            >
              {{ item.reason }}
            </v-chip>
          </td>
          <td class="whitespace-nowrap px-6 py-4">
            <v-chip
              :color="emailStatusColors[item.status]"
              scale="2rem"
            >
              {{ item.score }}
            </v-chip>
          </td>
          <td class="whitespace-nowrap px-6 py-4">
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
