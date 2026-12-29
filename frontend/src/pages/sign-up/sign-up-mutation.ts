import { gql, type TypedDocumentNode } from "@apollo/client";
import type { AuthPayload } from "../../auth/session";

interface SignUpVariables {
  input: { name: string; email: string; password: string };
}

export const SIGN_UP: TypedDocumentNode<
  { signUp: AuthPayload },
  SignUpVariables
> = gql`
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) {
      token
      user {
        id
        name
        email
      }
    }
  }
`;
