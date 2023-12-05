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
  const { state, isClerkLoaded } = useClerkProvide();
  const auth = useAuth();

  const activeOrg = ref<OrganizationMembershipResource | null>();
  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();
  const orgInvites =
    ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>();

  function updateActiveOrg() {
    if (auth.orgId.value) {
      activeOrg.value = orgMemberships.value?.find(
        (org) => org.organization.id === auth.orgId.value
      );
    } else {
      activeOrg.value = null;
    }
  }

  async function fetchData() {
    const [
      orgInvitesResult,
      orgMembershipsResult,
      activeOrgMembershipsResult,
      activeOrgPendingInvitesResult,
    ] = await Promise.all([
      user.value?.getOrganizationInvitations(),
      user.value?.getOrganizationMemberships(),
      state.organization?.getMemberships(),
      state.organization?.getPendingInvitations(),
    ]);

    orgInvites.value = orgInvitesResult;
    orgMemberships.value = orgMembershipsResult;
    activeOrgMemberships.value = activeOrgMembershipsResult;
    activeOrgPendingInvites.value = activeOrgPendingInvitesResult;

    updateActiveOrg();
  }

  function setActiveOrg(orgId: string | undefined) {
    return setActive.value!({
      organization: orgId || null,
    });
  }

  const profileInitial = computed(() => {
    if (activeOrg.value) {
      return activeOrg.value?.organization.name[0].toUpperCase() || '';
    } else if (user) {
      return (
        user.value?.primaryEmailAddress?.emailAddress[0].toUpperCase() || ''
      );
    }
  });

  watchEffect(() => {
    if (isClerkLoaded.value && !orgMemberships.value) {
      fetchData();
    }
  });

  watch(auth.orgId, updateActiveOrg);

  return {
    createOrganization,
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg,
    fetchData,
    profileInitial,
  };
});
