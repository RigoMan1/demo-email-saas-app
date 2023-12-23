<script setup lang="ts">
const invoiceTableHeaders = [
  {
    label: 'Amount',
    key: 'amount',
  },

  {
    label: 'Number',
    key: 'number',
  },
  {
    label: 'Created',
    key: 'created',
  },
  {
    label: '',
    key: '',
    width: '20%',
  },
];

const invoices = [
  {
    amount: '$30.00',
    number: '49AD4T6-1833',
    created: '10/10/2023 7:52 PM',
  },
  {
    amount: '$30.00',
    number: '49AD4T6-1833',
    created: '10/10/2023 7:52 PM',
  },
  {
    amount: '$30.00',
    number: '49AD4T6-1833',
    created: '10/10/2023 7:52 PM',
  },
  {
    amount: '$30.00',
    number: '49AD4T6-1833',
    created: '10/10/2023 7:52 PM',
  },
  {
    amount: '$30.00',
    number: '49AD4T6-1833',
    created: '10/10/2023 7:52 PM',
  },
];
</script>

<template>
  <settings-card
    title="Invoices"
    hide-footer
  >
    <template #content-no-padding>
      <div class="overflow-auto">
        <table class="min-w-full">
          <thead class="mb-1 h-[25px] bg-gray-100">
            <tr>
              <th
                v-for="header in invoiceTableHeaders"
                :key="header.key"
                scope="col"
                class="px-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 first:pl-8 last:text-right"
                :style="{ width: header.width }"
              >
                {{ header.label }}
              </th>
            </tr>
          </thead>
          <tbody class="mt-1 divide-y divide-gray-200 bg-white">
            <tr
              v-for="(item, index) in invoices"
              :key="index"
              class="h-14 w-full cursor-pointer hover:bg-gray-100"
            >
              <td>
                <div class="flex items-center pl-8">
                  <v-text>{{ item.amount }}</v-text>
                  <v-chip
                    class="ml-3"
                    text="paid"
                    color="success"
                    label
                    size="xs"
                  />
                </div>
              </td>

              <td class="whitespace-nowrap px-3">
                <v-text variant="body-2">
                  {{ item.number }}
                </v-text>
              </td>

              <td class="whitespace-nowrap px-3">
                <v-text variant="body-2">
                  {{ item.created }}
                </v-text>
              </td>

              <td>
                <div class="flex justify-end">
                  <v-button
                    text="view"
                    size="sm"
                    variant="text"
                  />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="border-t px-8 py-2">
        <v-button
          variant="text"
          unstyled
          text="See older invoices"
          class="rounded-md px-3 py-2 text-base font-medium text-primary-600 -ml-3"
        />
      </div>
    </template>
  </settings-card>
</template>
