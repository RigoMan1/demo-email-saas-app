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
          <template
            v-for="reason in ['free', 'role', 'disposable', 'accept_all']"
            :key="reason"
          >
            <v-icon
              v-if="reason"
              class="text-gray-400"
              :name="iconMap[reason]"
            />
          </template>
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
          <v-chip :color="emailStatusColors[item.status]">
            {{ item.score }}
          </v-chip>
        </td>
        <td class="whitespace-nowrap px-6 py-4">
          <v-chip :color="emailStatusColors[item.status]">
            {{ item.status }}
          </v-chip>
        </td>
      </tr>
    </tbody>
  </table>
</template>
