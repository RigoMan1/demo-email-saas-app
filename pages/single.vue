<script setup lang="ts">
import { emailStatusColors } from '@/stores/useBulkEmailStore';
import type { EmailSchema } from '@/stores/useBulkEmailStore';

useSeoMeta({ title: 'Single Checker - ListCleanser' });

const { openDialog, closeDialog, dialogs } = useDialogManager({
  email: false,
  emailData: false,
});

const tableHeaders = [
  {
    label: 'Email',
    key: 'email',
    width: '100%',
  },

  {
    label: 'Score',
    key: 'score',
    width: '0%',
  },
  {
    label: 'Status',
    key: 'status',
    width: '0%',
  },
];

const recentlyVerified: EmailSchema[] = [
  {
    email: 'sakibhasan65@mail.com',
    score: 90,
    status: 'deliverable',
    reason: 'accepted_domain',
    domain: 'yahoo.com',
    smtp_provider: 'Bauer-Walker',
    mx_record: 'mx.yahoo.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'sakibhasan65@mail.com',
    score: 65,
    status: 'risky',
    reason: 'accepted_domain',
    domain: 'yahoo.com',
    smtp_provider: 'Bauer-Walker',
    mx_record: 'mx.yahoo.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
  {
    email: 'sakibhasan65@mail.com',
    score: 20,
    status: 'undeliverable',
    reason: 'accepted_domain',
    domain: 'yahoo.com',
    smtp_provider: 'Bauer-Walker',
    mx_record: 'mx.yahoo.com',
    free: true,
    role: false,
    disposable: true,
    accept_all: true,
  },
];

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
  <dialog-email-details
    v-model="dialogs.emailData"
    :email="activeRow || ({} as EmailSchema)"
    @close="
      closeDialog('emailData');
      clearActiveRow();
    "
  />

  <div class="container">
    <div class="mx-auto max-w-[43.4375rem] space-y-6 pt-12">
      <simple-card title="Email Verifier">
        <div class="px-8 py-7">
          <vee-text-field
            name="email"
            placeholder="person@example.com"
          >
            <template #label>
              <v-text
                class="mb-2 text-gray-500"
                variant="subtitle-1"
              >
                Enter an email address
              </v-text>
            </template>
            <template #appendOuter>
              <v-button
                :loading="false"
                text="Verify"
                prepend-icon="i-heroicons-magnifying-glass"
                @click="openDialog('email')"
              />
            </template>
          </vee-text-field>
        </div>
      </simple-card>

      <simple-card>
        <div class="flex justify-between px-8 py-4">
          <v-text>name@email.com</v-text>
          <div class="flex items-center space-x-2">
            <v-progress-circular
              color="primary"
              size="sm"
              indeterminate
            />
            <v-text tag="span"> Verifying... </v-text>
          </div>
        </div>
      </simple-card>

      <simple-card title="Recently Verified">
        <div class="overflow-auto">
          <table class="min-w-full">
            <thead class="mb-1 h-[25px] bg-gray-100">
              <tr>
                <th
                  v-for="header in tableHeaders"
                  :key="header.key"
                  scope="col"
                  class="px-8 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 last:text-right"
                  :style="{ width: header.width }"
                >
                  {{ header.label }}
                </th>
              </tr>
            </thead>
            <tbody class="mt-1 divide-y divide-gray-200 bg-white">
              <tr
                v-for="(item, index) in recentlyVerified"
                :key="index"
                class="h-14 w-full cursor-pointer hover:bg-gray-100"
                @click="handleRowClick(item)"
              >
                <td class="pl-8">
                  <v-text>{{ item.email }}</v-text>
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
                <td class="pr-4">
                  <email-table-status-chip :status="item.status" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="border-t px-8 py-2">
          <v-button
            variant="text"
            unstyled
            text="See older verifications"
            class="-ml-2 rounded p-2 text-base font-medium text-primary-600"
          />
        </div>
      </simple-card>
    </div>
  </div>
</template>
