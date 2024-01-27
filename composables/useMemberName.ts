import type {
  OrganizationMembershipResource,
  OrganizationInvitationResource,
} from '@clerk/types';

export function isOrganizationMembershipResource(
  member: any
): member is OrganizationMembershipResource {
  return (
    'role' in member && 'organization' in member && 'publicUserData' in member
  );
}

export function isOrganizationInvitationResource(
  member: any
): member is OrganizationInvitationResource {
  return (
    'emailAddress' in member &&
    'organizationId' in member &&
    'role' in member &&
    'status' in member
  );
}

export function useMemberName(
  member: OrganizationMembershipResource | OrganizationInvitationResource
) {
  return computed(() => {
    if (member) {
      if (isOrganizationMembershipResource(member)) {
        return member.publicUserData.identifier;
      }

      if (isOrganizationInvitationResource(member)) {
        return member.emailAddress;
      }
    }

    return '';
  });
}
