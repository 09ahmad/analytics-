import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Edge-compatible auth instance — uses only authConfig (no PrismaAdapter)
// This avoids pulling in the Node.js-only PrismaClient into the Edge Runtime
export const { auth } = NextAuth(authConfig);

export { auth as middleware };
