import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import {
  useClerk,
  useUser,
  useAuth,
  useClerkProvide,
  useSessionList,
} from 'vue-clerk';

export const useClerkStore = defineStore('clerkStore', () => {
  const { setActive } = useSessionList();
  const { createOrganization } = useClerk();
  const { user } = useUser();
  const { isClerkLoaded } = useClerkProvide();
  const auth = useAuth();

  const activeOrg = ref<OrganizationMembershipResource | null>();
  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();
  const orgInvites =
    ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();

  async function loadUserOrgData() {
    const [orgInvitesResult, orgMembershipsResult] = await Promise.all([
      user.value?.getOrganizationInvitations(),
      user.value?.getOrganizationMemberships(),
    ]);

    orgInvites.value = orgInvitesResult;
    orgMemberships.value = orgMembershipsResult;
  }

  async function loadActiveOrgData() {
    const [activeOrgMembershipsResult, activeOrgPendingInvitesResult] =
      await Promise.all([
        activeOrg.value?.organization.getMemberships(),
        activeOrg.value?.organization.getPendingInvitations(),
      ]);

    activeOrgMemberships.value = activeOrgMembershipsResult;
    activeOrgPendingInvites.value = activeOrgPendingInvitesResult;
  }

  function updateActiveOrg() {
    const orgId = auth.orgId.value;
    activeOrg.value =
      orgMemberships.value?.find((org) => org.organization.id === orgId) ||
      null;

    if (activeOrg.value) {
      loadActiveOrgData();
    }
  }

  function setActiveOrg(orgId: string | undefined) {
    return setActive.value!({
      organization: orgId || null,
    });
  }

  watch(isClerkLoaded, async (isLoaded) => {
    if (isLoaded) {
      await loadUserOrgData();
      updateActiveOrg();
    }
  });

  watch(auth.orgId, updateActiveOrg);

  const profileInitial = computed(() => {
    return (
      activeOrg.value?.organization.name[0]?.toUpperCase() ||
      user.value?.primaryEmailAddress?.emailAddress[0]?.toUpperCase() ||
      ''
    );
  });

  return {
    createOrganization,
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg,
    profileInitial,
  };
});
