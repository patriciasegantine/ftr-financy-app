import { gql, type TypedDocumentNode } from "@apollo/client";
import type { User } from "../../auth/current-user";

// Returns the id, so Apollo updates the cached user and every screen showing it.
export const UPDATE_PROFILE: TypedDocumentNode<
  { updateProfile: User },
  { input: { name: string } }
> = gql`
  mutation UpdateProfile($input: ProfileInput!) {
    updateProfile(input: $input) {
      id
      name
      email
    }
  }
`;
