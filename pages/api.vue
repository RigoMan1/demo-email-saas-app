<script setup lang="ts">
import { useBulkEmailStore } from '~/stores/useBulkEmailStore';

const { state } = useBulkEmailStore();

const tableHeaders = ['email', '', 'reason', 'score', 'status'];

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
</script>

<template>
  <table>
    <!-- <table-head :headers="tableHeaders" /> -->

    <tbody class="divide-y">
      <tr
        v-for="(item, index) in state.uploadedLists[3].data"
        :key="index"
        class="cursor-pointer py-4 hover:bg-gray-100"
      >
        <td
          bd
          style="width: 50%"
        >
          <v-text>{{ item.email }}</v-text>
        </td>

        <td
          bd
          style="width: 10%"
        >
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
          </div>
        </td>

        <td
          bd
          style="width: 10%"
        >
          <v-chip
            class="!capitalize"
            color="light"
            label
          >
            {{ reasonLabelsMap[item.reason] }}
          </v-chip>
        </td>
        <td
          bd
          class="text-center"
          style="width: 0%"
        >
          <v-chip
            :color="emailStatusColors[item.status]"
            scale="2rem"
          >
            {{ item.score }}
          </v-chip>
        </td>
        <td
          bd
          style="width: 10%"
        >
          <v-chip :color="emailStatusColors[item.status]">
            {{ item.status }}
          </v-chip>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style></style>
