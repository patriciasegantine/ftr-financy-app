import { gql, type TypedDocumentNode } from "@apollo/client";
import type { AuthPayload } from "../../auth/session";

interface LoginVariables {
  input: { email: string; password: string };
}

export const LOGIN: TypedDocumentNode<{ login: AuthPayload }, LoginVariables> =
  gql`
    mutation Login($input: LoginInput!) {
      login(input: $input) {
        token
        user {
          id
          name
          email
        }
      }
    }
  `;
