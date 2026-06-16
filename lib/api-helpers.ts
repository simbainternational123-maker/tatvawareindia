import { auth } from "@/lib/auth";
import { apiError } from "@/lib/utils";
import { NextResponse } from "next/server";
import { Session } from "next-auth"; // Add this import

export async function requireAdmin(): Promise<
  { error: NextResponse; session?: never } | { session: Session; error?: never }
> {
  const session = await auth();

  if (!session?.user) {
    return { error: apiError("Unauthorized", 401) };
  }

  const role = (session.user as { role?: string }).role;

  if (role !== "admin" && role !== "editor") {
    return { error: apiError("Forbidden", 403) };
  }

  // Explicitly return the session as the expected type
  return { session: session as Session };
}

export function parseBody<T>(req: Request): Promise<T> {
  return req.json() as Promise<T>;
}
