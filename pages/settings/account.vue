<script setup lang="ts">
import type {
  OrganizationMembershipResource,
  OrganizationInvitationResource,
} from '@clerk/types';
import { useUser, useClerkProvide } from 'vue-clerk';

import { string, object } from 'yup';

useSeoMeta({ title: 'Account Settings - ListCleanser' });

const { state } = useClerkProvide();
const { user } = useUser();
const { activeOrg, activeOrgMemberships, activeOrgPendingInvites } =
  storeToRefs(useClerkStore());

const { dialogs, closeDialog, openDialog } = useDialogManager({
  setAdminConfirm: false,
  setAdminSuccess: false,
  removeMemberConfirm: false,
  removeMemberSuccess: false,
  leaveTeamConfirm: false,
  deleteTeamConfirm: false,
  clerkError: false,
});

const clerkError = ref({
  text: '',
  title: '',
});

function isOrganizationMembershipResource(
  member: any
): member is OrganizationMembershipResource {
  return (
    'role' in member && 'organization' in member && 'publicUserData' in member
  );
}

function isOrganizationInvitationResource(
  member: any
): member is OrganizationInvitationResource {
  return (
    'emailAddress' in member &&
    'organizationId' in member &&
    'role' in member &&
    'status' in member
  );
}

const selectedMember = ref<
  OrganizationMembershipResource | OrganizationInvitationResource | null
>(null);

const selectedMemberName = computed(() => {
  if (selectedMember.value) {
    if (isOrganizationMembershipResource(selectedMember.value)) {
      return selectedMember.value.publicUserData.identifier;
    }

    if (isOrganizationInvitationResource(selectedMember.value)) {
      return selectedMember.value.emailAddress;
    }
  }

  return '';
});

// Rename team
const teamNameSchema = object({
  name: string().required(),
});

const { execute: renameTeam, pending: renameTeamLoading } = useAsyncClerk(
  async (name: string, resetField: any) => {
    await activeOrg?.value?.organization.update({ name });

    resetField('name');
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Rename Team';
      openDialog('clerkError');
    },
  }
);

// Invite member
const emailSchema = object({
  email: string().required().email(),
});

const { execute: sendInvite, pending: sendInviteLoading } = useAsyncClerk(
  async (email: string, resetField: any) => {
    await activeOrg?.value?.organization.inviteMember({
      emailAddress: email,
      role: 'basic_member',
    });

    resetField('email');
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Send Invite';
      openDialog('clerkError');
    },
  }
);

// Set admin
const { execute: setAdmin, pending: setAdminLoading } = useAsyncClerk(
  async () => {
    if (selectedMember.value) {
      if (isOrganizationMembershipResource(selectedMember.value)) {
        await selectedMember.value.update({ role: 'admin' });

        openDialog('setAdminSuccess');
      }
    }
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Set Admin';
      openDialog('clerkError');
    },
  }
);

// Remove member
const { execute: removeMember, pending: removeMemberLoading } = useAsyncClerk(
  async () => {
    if (selectedMember.value) {
      if (isOrganizationMembershipResource(selectedMember.value)) {
        await selectedMember.value.destroy();
      }

      if (isOrganizationInvitationResource(selectedMember.value)) {
        await selectedMember.value.revoke();
      }

      openDialog('removeMemberSuccess');
    }
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Remove Member';
      openDialog('clerkError');
    },
  }
);

// Leave team
const { execute: leaveTeam, pending: leaveTeamLoading } = useAsyncClerk(
  async () => {
    if (activeOrg?.value?.organization.id) {
      await user?.value?.leaveOrganization(activeOrg?.value?.organization.id);

      closeDialog('leaveTeamConfirm');
    }
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Leave Team';
      openDialog('clerkError');
    },
  }
);

// Delete team
const { execute: deleteTeam, pending: deleteTeamLoading } = useAsyncClerk(
  async () => {
    await activeOrg?.value?.organization.destroy();

    closeDialog('deleteTeamConfirm');
  },
  {
    onError: (error: any) => {
      clerkError.value.text = error;
      clerkError.value.title = 'Failed to Delete Team';
      openDialog('clerkError');
    },
  }
);

const clearSelectedMember = () => {
  setTimeout(() => {
    selectedMember.value = null;
  }, 300);
};
</script>

<template>
  <vee-form
    v-slot="{ values, handleSubmit, resetField }"
    :validation-schema="teamNameSchema"
  >
    <settings-card
      :loading="renameTeamLoading"
      title="Account"
      :hide-footer="!values.name?.length"
      @click:primary-action="
        handleSubmit(() => renameTeam(values.name, resetField))
      "
      @click:secondary-action="resetField('name')"
    >
      <vee-text-field
        label="Company Name"
        name="name"
      />
    </settings-card>
  </vee-form>

  <settings-card
    v-if="activeOrg"
    :title="state.organization?.name || ''"
  >
    <template #header-actions>
      <div class="flex space-x-2">
        <v-button
          text="Leave"
          prepend-icon="i-heroicons-arrow-left-on-rectangle"
          color="light"
          variant="outlined"
          size="sm"
          @click="openDialog('leaveTeamConfirm')"
        />
        <v-button
          v-if="activeOrg.role === 'admin'"
          text="Delete"
          prepend-icon="i-heroicons-trash"
          color="error"
          variant="outlined"
          size="sm"
          @click="openDialog('deleteTeamConfirm')"
        />
      </div>
    </template>
    <vee-form
      v-slot="{ values, handleSubmit, resetField }"
      :validation-schema="emailSchema"
    >
      <vee-text-field
        label="Invite New Member"
        name="email"
        prepend-inner="i-heroicons-solid-envelope"
      >
        <template #appendOuter>
          <v-button
            :loading="sendInviteLoading"
            size="sm"
            @click.prevent="
              handleSubmit(() => sendInvite(values.email, resetField))
            "
          >
            <span class="hidden sm:block">send invite</span>
            <v-icon
              class="sm:!hidden"
              name="i-heroicons-paper-airplane"
            />
          </v-button>
        </template>
      </vee-text-field>
    </vee-form>

    <template #footer>
      <div class="w-full">
        <profile-info-tile
          v-for="member in activeOrgMemberships"
          :key="member.id"
          :member="member"
        >
          <team-member-menu
            :disabled="
              user?.id === member.publicUserData.userId ||
              activeOrg?.role !== 'admin'
            "
            @set-admin="
              openDialog('setAdminConfirm');
              selectedMember = member;
            "
            @remove="
              openDialog('removeMemberConfirm');
              selectedMember = member;
            "
          />
        </profile-info-tile>

        <profile-info-tile
          v-for="member in activeOrgPendingInvites"
          :key="member.id"
          :member-pending="member"
        >
          <team-member-menu
            is-pending
            @set-admin="
              openDialog('setAdminConfirm');
              selectedMember = member;
            "
            @remove="
              openDialog('removeMemberConfirm');
              selectedMember = member;
            "
          />
        </profile-info-tile>
      </div>
    </template>
  </settings-card>

  <!-- dialogs -->
  <dialog-alert
    v-model="dialogs.clerkError"
    icon="i-heroicons-exclamation-circle"
    icon-color="error"
    :title="clerkError.title"
    :text="clerkError.text"
    primary-action-text="Done"
    @click:primary-action="
      closeDialog('clerkError');
      clearSelectedMember();
    "
  />

  <dialog-alert
    v-model="dialogs.setAdminConfirm"
    :loading="setAdminLoading"
    icon="i-heroicons-building-library"
    :title="`Are you sure you want to set ${selectedMemberName} as an admin?`"
    secondary-action-text="Cancel"
    primary-action-text="Confirm"
    @click:primary-action="setAdmin"
    @click:secondary-action="
      closeDialog('setAdminConfirm');
      clearSelectedMember();
    "
  >
    <v-text>
      This will give them full control over the
      <span class="font-bold">{{ state.organization?.name }}</span>
      account.
    </v-text>
  </dialog-alert>

  <dialog-alert
    v-model="dialogs.setAdminSuccess"
    icon="i-heroicons-check-circle"
    :title="`${selectedMemberName} was given admin access to the ${state.organization?.name} account.`"
    primary-action-text="Done"
    @click:primary-action="
      closeDialog('setAdminSuccess');
      clearSelectedMember();
    "
  />

  <dialog-alert
    v-model="dialogs.removeMemberConfirm"
    :loading="removeMemberLoading"
    icon="i-heroicons-exclamation-circle"
    icon-color="error"
    :title="`Are you sure you want to remove ${selectedMemberName}?`"
    text="They will no longer be able to access this account."
    secondary-action-text="Cancel"
    primary-action-text="Confirm"
    primary-action-color="error"
    @click:primary-action="removeMember"
    @click:secondary-action="
      closeDialog('removeMemberConfirm');
      clearSelectedMember();
    "
  />

  <dialog-alert
    v-model="dialogs.removeMemberSuccess"
    icon="i-heroicons-check-circle"
    :title="`${selectedMemberName} was removed from this account.`"
    text="You can re-invite them at any time."
    primary-action-text="Done"
    @click:primary-action="
      closeDialog('removeMemberSuccess');
      clearSelectedMember();
    "
  />

  <dialog-alert
    v-model="dialogs.leaveTeamConfirm"
    :loading="leaveTeamLoading"
    icon="i-heroicons-exclamation-circle"
    icon-color="error"
    title="Are you sure you want to leave this team?"
    text="You will no longer have access to this account."
    secondary-action-text="Cancel"
    primary-action-text="Confirm"
    primary-action-color="error"
    @click:primary-action="leaveTeam"
    @click:secondary-action="closeDialog('leaveTeamConfirm')"
  />

  <vee-form
    v-slot="{ values, handleSubmit }"
    :validation-schema="teamNameSchema"
  >
    <dialog-alert
      v-model="dialogs.deleteTeamConfirm"
      :loading="deleteTeamLoading"
      :disabled="state.organization?.name !== values.name"
      icon="i-heroicons-exclamation-circle"
      icon-color="error"
      title="Are you sure you want to delete this team?"
      text="This action cannot be undone."
      secondary-action-text="Cancel"
      primary-action-text="Confirm"
      primary-action-color="error"
      @click:primary-action="handleSubmit(deleteTeam)"
      @click:secondary-action="closeDialog('deleteTeamConfirm')"
    >
      <vee-text-field
        name="name"
        class="text-left"
      >
        <template #label>
          Type
          <span class="font-bold">
            {{ state.organization?.name }}
          </span>
          to confirm
        </template>
      </vee-text-field>
    </dialog-alert>
  </vee-form>
</template>
