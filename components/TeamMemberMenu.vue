<script setup lang="ts">
import type {
  OrganizationMembershipResource,
  OrganizationInvitationResource,
} from '@clerk/types';

import {
  isOrganizationInvitationResource,
  isOrganizationMembershipResource,
} from '@/composables/useMemberName';

import { useClerkProvide } from 'vue-clerk';

useSeoMeta({ title: 'Account Settings - ListCleanser' });

const { state } = useClerkProvide();

const { dialogs, closeDialog, openDialog } = useDialogManager({
  setAdminConfirm: false,
  setAdminSuccess: false,
  removeMemberConfirm: false,
  removeMemberSuccess: false,
});

const props = defineProps<{
  isPending?: boolean;
  disabled?: boolean;
  member: OrganizationMembershipResource | OrganizationInvitationResource;
}>();

// emit clerk error
const emit = defineEmits(['clerkError']);

const memberName = useMemberName(props.member);

// Set admin
const { execute: setAdmin, pending: setAdminLoading } = useAsyncClerk(
  async () => {
    if (isOrganizationMembershipResource(props.member)) {
      await props.member.update({ role: 'admin' });

      openDialog('setAdminSuccess');
    }
  },
  {
    onError: (error: any) => emit('clerkError', error, 'Failed to Set Admin'),
  }
);

// Remove member
const { execute: removeMember, pending: removeMemberLoading } = useAsyncClerk(
  async () => {
    if (props.member) {
      if (isOrganizationMembershipResource(props.member)) {
        await props.member.destroy();
      }

      if (isOrganizationInvitationResource(props.member)) {
        await props.member.revoke();
      }

      openDialog('removeMemberSuccess');
    }
  },
  {
    onError: (error: any) =>
      emit('clerkError', error, 'Failed to Remove Member'),
  }
);
</script>

<template>
  <div>
    <v-menu
      location="bottom end"
      offset="8"
    >
      <template #activator="{ props: vProps }">
        <v-button
          v-bind="vProps"
          variant="tonal"
          color="light"
          icon="i-heroicons-solid-ellipsis-vertical"
          size="xs"
          :disabled="disabled"
        />
      </template>
      <div class="px-1 py-2">
        <template v-if="isPending">
          <v-list-item
            class="rounded p-2 font-medium text-[#344054] hover:bg-gray-100"
            @click="openDialog('removeMemberConfirm')"
          >
            <v-icon
              class="text-[#9EA7B7]"
              name="i-heroicons-solid-trash"
            />
            <span class="ml-4">Revoke</span>
          </v-list-item>
        </template>
        <template v-else>
          <v-list-item
            class="rounded p-2 font-medium text-[#344054] hover:bg-gray-100"
            @click="openDialog('setAdminConfirm')"
          >
            <v-icon
              class="text-[#9EA7B7]"
              name="i-heroicons-solid-building-library"
            />
            <span class="ml-4">Set Admin</span>
          </v-list-item>

          <v-list-item
            class="rounded p-2 font-medium text-[#344054] hover:bg-gray-100"
            @click="openDialog('removeMemberConfirm')"
          >
            <v-icon
              class="text-[#9EA7B7]"
              name="i-heroicons-solid-trash"
            />
            <span class="ml-4">Remove</span>
          </v-list-item>
        </template>
      </div>
    </v-menu>

    <dialog-alert
      v-model="dialogs.setAdminConfirm"
      :loading="setAdminLoading"
      icon="i-heroicons-building-library"
      :title="`Are you sure you want to set ${memberName} as an admin?`"
      secondary-action-text="Cancel"
      primary-action-text="Confirm"
      @click:primary-action="setAdmin"
      @click:secondary-action="closeDialog('setAdminConfirm')"
    >
      <v-text>
        This will give them full control over the
        <span class="font-bold">{{ state.organization?.name }}</span>
        account.
      </v-text>
    </dialog-alert>

    <dialog-alert
      v-model="dialogs.removeMemberConfirm"
      :loading="removeMemberLoading"
      icon="i-heroicons-exclamation-circle"
      icon-color="error"
      :title="`Are you sure you want to remove ${memberName}?`"
      text="They will no longer be able to access this account."
      secondary-action-text="Cancel"
      primary-action-text="Confirm"
      primary-action-color="error"
      @click:primary-action="removeMember"
      @click:secondary-action="closeDialog('removeMemberConfirm')"
    />

    <dialog-alert
      v-model="dialogs.setAdminSuccess"
      icon="i-heroicons-check-circle"
      :title="`${member} was given admin access to the ${state.organization?.name} account.`"
      primary-action-text="Done"
      @click:primary-action="closeDialog('setAdminSuccess')"
    />

    <dialog-alert
      v-model="dialogs.removeMemberSuccess"
      icon="i-heroicons-check-circle"
      :title="`${member} was removed from this account.`"
      text="You can re-invite them at any time."
      primary-action-text="Done"
      @click:primary-action="closeDialog('removeMemberSuccess')"
    />
  </div>
</template>
