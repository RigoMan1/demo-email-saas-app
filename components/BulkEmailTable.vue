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

    <table-wrapper
      class="mt-8"
      :headers="tableHeaders"
    >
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
            <template
              v-for="attribute in ['free', 'role', 'disposable', 'accept_all']"
            >
              <div
                v-if="item[attribute]"
                :key="attribute"
                class="inline-block"
              >
                <email-table-attribute-icon
                  class="text-gray-400/80"
                  :attribute="attribute"
                />
              </div>
            </template>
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
            <email-table-status-chip :status="item.status" />
          </td>
        </tr>
      </tbody>
    </table-wrapper>
  </div>
</template>
