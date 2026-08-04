"use client";

import { ClerkProvider as ClerkProviderBase } from "@clerk/nextjs";

export function ClerkProvider({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProviderBase
      appearance={{
        variables: {
          colorPrimary: "#6366f1",
        },
      }}
    >
      {children}
    </ClerkProviderBase>
  );
}
