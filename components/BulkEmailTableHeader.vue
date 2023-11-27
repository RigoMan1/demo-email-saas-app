<script setup lang="ts">
import { string, object } from 'yup';

const { dialogs, openDialog, closeDialog } = useDialogManager({
  export: false,
  recentExports: false,
  deleteListConfirm: false,
  deleteListSuccess: false,
  editListName: false,
});

const listNameSchema = object({
  name: string().required(),
});
</script>

<template>
  <v-grid>
    <v-cell
      :span-x="{
        base: 12,
        sm: 8,
      }"
      class="flex items-center space-x-4"
    >
      <v-progress-circular
        color="primary"
        model-value="50"
        scale="56"
        thickness="4"
      >
        <v-text
          class="font-bold text-primary-600"
          variant="subtitle-1"
        >
          50%
        </v-text>
      </v-progress-circular>
      <div>
        <div class="flex flex-1 items-center">
          <v-heading-2>List name</v-heading-2>
          <v-button
            class="ml-2"
            color="light"
            variant="text"
            icon="i-heroicons-pencil-square"
            @click="openDialog('editListName')"
          />

          <vee-form v-slot="{ values, handleSubmit }">
            <dialog-card
              v-model="dialogs.editListName"
              icon="i-heroicons-check-circle"
              title="Update List Name"
              class="max-w-[29rem]"
            >
              <template #content>
                <vee-text-field
                  name="name"
                  label="List name"
                />
              </template>
              <template #footer>
                <v-button
                  text="Cancel"
                  variant="outlined"
                  color="light"
                  block
                  @click="closeDialog('editListName')"
                />
                <v-button
                  text="Save"
                  block
                />
              </template>
            </dialog-card>
          </vee-form>
        </div>

        <v-text>Uploaded 9/20/23 at 5:45 pm</v-text>
      </div>
    </v-cell>
    <v-cell
      :span-x="{
        base: 12,
        sm: 4,
      }"
      class="flex items-center space-x-2 sm:justify-end"
    >
      <dialog-bulk-email-recent-exports
        v-model="dialogs.recentExports"
        @new-export="openDialog('export')"
        @close="closeDialog('recentExports')"
      />

      <dialog-bulk-email-export
        v-model="dialogs.export"
        @close="closeDialog('export')"
      />

      <v-button
        text="Export"
        color="light"
        variant="outlined"
        prepend-icon="i-heroicons-cloud-arrow-down"
        @click="openDialog('recentExports')"
      />

      <v-button
        text="Delete"
        color="light"
        variant="outlined"
        prepend-icon="i-heroicons-trash"
        @click="openDialog('deleteListConfirm')"
      />
      <vee-form
        v-slot="{ values, handleSubmit }"
        :validation-schema="listNameSchema"
      >
        <dialog-alert
          v-model="dialogs.deleteListConfirm"
          :loading="false"
          :disabled="false"
          icon="i-heroicons-exclamation-circle"
          icon-color="error"
          title="Delete list"
          text="Are you sure you want to delete this list?"
          secondary-action-text="Cancel"
          primary-action-text="Confirm"
          primary-action-color="error"
          @click:primary-action="openDialog('deleteListSuccess')"
          @click:secondary-action="closeDialog('deleteListConfirm')"
        >
          <vee-text-field
            name="name"
            class="text-left"
          >
            <template #label>
              Type
              <span class="font-bold">{Team Name}</span>
              to confirm
            </template>
          </vee-text-field>
        </dialog-alert>
      </vee-form>
      <dialog-alert
        v-model="dialogs.deleteListSuccess"
        icon="i-heroicons-check-circle"
        title="Your list was deleted."
        primary-action-text="Done"
        @click:primary-action="closeDialog('deleteListSuccess')"
      />
    </v-cell>
  </v-grid>
</template>
