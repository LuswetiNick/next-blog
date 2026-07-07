"use client"

import { ReactNode } from "react"
import { ConvexReactClient } from "convex/react"
import { authClient } from "@/lib/auth-client"
import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react"
import type { AuthClient } from "@convex-dev/better-auth/react"

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
const providerAuthClient = authClient as unknown as AuthClient

export function ConvexClientProvider({
  children,
  initialToken,
}: {
  children: ReactNode
  initialToken?: string | null
}) {
  return (
    <ConvexBetterAuthProvider
      client={convex}
      authClient={providerAuthClient}
      initialToken={initialToken}
    >
      {children}
    </ConvexBetterAuthProvider>
  )
}
