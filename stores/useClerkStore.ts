import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  UserOrganizationInvitationResource,
  OrganizationInvitationResource,
  ClerkPaginatedResponse,
  OrganizationMembershipResource,
} from '@clerk/types';
import {
  useUser,
  useAuth,
  useClerkProvide,
  useSessionList,
  useClerk,
} from 'vue-clerk';

export const useClerkStore = defineStore('clerkStore', () => {
  const { setActive } = useSessionList();
  const { user } = useUser();
  const { isClerkLoaded, state } = useClerkProvide();
  const { createOrganization } = useClerk();
  const auth = useAuth();

  const orgMemberships = ref<OrganizationMembershipResource[]>();
  const orgInvites = ref<ClerkPaginatedResponse<UserOrganizationInvitationResource>>(); // prettier-ignore
  const activeOrg = ref<OrganizationMembershipResource | null>();
  const activeOrgMemberships = ref<OrganizationMembershipResource[]>();
  const activeOrgPendingInvites = ref<OrganizationInvitationResource[]>();

  let isUserDataStale = true;
  let isOrgDataStale = true;

  async function fetchUserOrgData() {
    if (!isUserDataStale) return;

    try {
      const [orgInvitesResult, orgMembershipsResult] = await Promise.all([
        user.value?.getOrganizationInvitations(),
        user.value?.getOrganizationMemberships(),
      ]);

      orgInvites.value = orgInvitesResult;
      orgMemberships.value = orgMembershipsResult;

      isUserDataStale = false;
    } catch (error) {
      console.error('Failed to load user organization data:', error);
    }
  }

  async function fetchActiveOrgData() {
    if (!isOrgDataStale || !activeOrg.value?.organization) return;

    try {
      const [memberships, pendingInvites] = await Promise.all([
        activeOrg.value.organization.getMemberships(),
        activeOrg.value.organization.getPendingInvitations(),
      ]);

      activeOrgMemberships.value = memberships;
      activeOrgPendingInvites.value = pendingInvites;

      isOrgDataStale = false;
    } catch (error) {
      console.error('Failed to load active organization data:', error);
    }
  }

  function setActiveOrg(orgId: string | undefined) {
    return setActive.value!({ organization: orgId || null });
  }

  function updateActiveOrg() {
    const orgId = auth.orgId.value;

    activeOrg.value =
      orgMemberships.value?.find((org) => org.organization.id === orgId) ||
      null;

    if (activeOrg.value) fetchActiveOrgData();
  }

  async function createOrg(name: string) {
    try {
      const newOrg = await createOrganization({ name });

      await fetchUserOrgData();
      setActiveOrg(newOrg.id);
    } catch (error) {
      console.error('Failed to create organization:', error);
    }
  }

  // watch:initial load
  watch(
    isClerkLoaded,
    async (isLoaded, prevIsLoaded) => {
      if (isLoaded && !prevIsLoaded) {
        await fetchUserOrgData();
        updateActiveOrg();
      }
    },
    { immediate: true }
  );

  const resetCooldown = 1000;

  let canCallResetUserStale = true;
  let canCallResetOrgStale = true;

  function resetUserStale() {
    if (canCallResetUserStale) {
      isUserDataStale = true;
      canCallResetUserStale = false;
      setTimeout(() => {
        canCallResetUserStale = true;
      }, resetCooldown);
    }
  }

  function resetOrgStale() {
    if (canCallResetOrgStale) {
      isOrgDataStale = true;
      canCallResetOrgStale = false;
      setTimeout(() => {
        canCallResetOrgStale = true;
      }, resetCooldown);
    }
  }

  // watch:change active org
  watch(auth.orgId, updateActiveOrg);
  // watch:reset stale flags when data is updated
  watch(() => state.user?.updatedAt, resetUserStale);
  watch(() => state.organization?.updatedAt, resetOrgStale);
  // watch:update data when stale
  watch(() => isUserDataStale,(stale) => stale && fetchUserOrgData()); // prettier-ignore
  watch(() => isOrgDataStale,(stale) => stale && fetchActiveOrgData()); // prettier-ignore

  return {
    auth,
    activeOrg,
    orgMemberships,
    orgInvites,
    activeOrgMemberships,
    activeOrgPendingInvites,
    setActiveOrg,
    fetchUserOrgData,
    createOrg,
  };
});
