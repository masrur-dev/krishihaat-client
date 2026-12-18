import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

import config from "./config";

export const authClient = createAuthClient({
  baseURL: config.authUrl,

  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
          input: false,
        },
        phone: {
          type: "string",
          required: false,
        },
        district: {
          type: "string",
          required: false,
        },
        address: {
          type: "string",
          required: false,
        },
        farmName: {
          type: "string",
          required: false,
        },
        isVerified: {
          type: "boolean",
          required: false,
          input: false,
        },
      },
    }),
  ],
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
} = authClient;

export type Session = typeof authClient.$Infer.Session;
export type AuthUser = Session["user"];