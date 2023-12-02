<script setup lang="ts">
const { dialogs, openDialog, closeDialog } = useDialogManager({
  email: false,
});
</script>

<template>
  <dialog-bulk-email-table-row
    v-model="dialogs.email"
    @close="closeDialog('email')"
  />
  <div class="mx-auto max-w-[43.4375rem] space-y-6 pt-8">
    <simple-card title="Email Verifier">
      <template #content>
        <vee-text-field
          label="Enter an email address"
          name="email"
        >
          <template #appendOuter>
            <v-button
              :loading="false"
              text="Verify"
              prepend-icon="i-heroicons-magnifying-glass"
              @click="openDialog('email')"
            />
          </template>
        </vee-text-field>
      </template>
    </simple-card>

    <simple-card>
      <template #content>
        <div class="flex justify-between">
          <v-text>name@email.com</v-text>
          <div class="flex space-x-2">
            <v-progress-circular
              color="primary"
              size="sm"
              indeterminate
            />
            <v-text tag="span"> Verifying... </v-text>
          </div>
        </div>
      </template>
    </simple-card>

    <simple-card title="Recently Verified">
      <template #content>
        <!-- TODO: make table component that takes data prop  -->
      </template>
    </simple-card>
  </div>
</template>
