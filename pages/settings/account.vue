<script setup lang="ts">
import type {
  OrganizationMembershipResource,
  OrganizationInvitationResource,
} from '@clerk/types';

definePageMeta({ layout: 'settings' });
import { string, object } from 'yup';

const { activeOrg, activeOrgMemberships, activeOrgPendingInvites } =
  useOrganizationList();

const { dialogs, closeDialog, openDialog } = useDialogManager({
  setAdminConfirm: false,
  setAdminSuccess: false,
  removeMemberConfirm: false,
  removeMemberSuccess: false,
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
  <dialog-card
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

  <dialog-card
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
      <span class="font-bold">{{ activeOrg?.organization.name }}</span>
      account.
    </v-text>
  </dialog-card>

  <dialog-card
    v-model="dialogs.setAdminSuccess"
    icon="i-heroicons-check-circle"
    :title="`${selectedMemberName} was given admin access to the ${activeOrg?.organization.name} account.`"
    primary-action-text="Done"
    @click:primary-action="
      closeDialog('setAdminSuccess');
      clearSelectedMember();
    "
  />

  <dialog-card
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

  <dialog-card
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

  <dialog-card
    v-model="dialogs.deleteTeamConfirm"
    :loading="deleteTeamLoading"
    icon="i-heroicons-exclamation-circle"
    icon-color="error"
    title="Are you sure you want to delete this team?"
    text="This action cannot be undone."
    secondary-action-text="Cancel"
    primary-action-text="Confirm"
    primary-action-color="error"
    @click:primary-action="deleteTeam"
    @click:secondary-action="closeDialog('deleteTeamConfirm')"
  />

  <vee-form
    v-slot="{ values, handleSubmit, resetField }"
    :validation-schema="teamNameSchema"
  >
    <settings-card
      :loading="renameTeamLoading"
      title="Account"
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
    :title="activeOrg.organization.name"
  >
    <template #header-actions>
      <v-button
        size="sm"
        icon="i-heroicons-trash"
        color="error"
        variant="text"
        @click="openDialog('deleteTeamConfirm')"
      />
    </template>
    <vee-form
      v-slot="{ values, handleSubmit, resetField }"
      :validation-schema="emailSchema"
    >
      <vee-text-field
        label="Invite New Member"
        name="email"
      >
        <template #appendOuter>
          <v-button
            :loading="sendInviteLoading"
            @click.prevent="
              handleSubmit(() => sendInvite(values.email, resetField))
            "
          >
            send invite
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
            v-slot="{ props }"
            @set-admin="
              openDialog('setAdminConfirm');
              selectedMember = member;
            "
            @remove="
              openDialog('removeMemberConfirm');
              selectedMember = member;
            "
          >
            <v-button
              v-bind="props"
              size="sm"
              variant="tonal"
              color="light"
              icon="i-heroicons-ellipsis-vertical"
            />
          </team-member-menu>
        </profile-info-tile>

        <profile-info-tile
          v-for="member in activeOrgPendingInvites"
          :key="member.id"
          :member-pending="member"
        >
          <team-member-menu
            v-slot="{ props }"
            is-pending
            @set-admin="
              openDialog('setAdminConfirm');
              selectedMember = member;
            "
            @remove="
              openDialog('removeMemberConfirm');
              selectedMember = member;
            "
          >
            <v-button
              v-bind="props"
              size="sm"
              variant="tonal"
              color="light"
              icon="i-heroicons-ellipsis-vertical"
            />
          </team-member-menu>
        </profile-info-tile>
      </div>
    </template>
  </settings-card>
</template>
