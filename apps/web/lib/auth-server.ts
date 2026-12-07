import { headers } from "next/headers";

export interface ServerSession {
  session: {
    id: string;
    userId: string;
    token: string;
    expiresAt: string;
    [key: string]: unknown;
  };
  user: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
    [key: string]: unknown;
  };
}

export async function getServerSession(
  requestHeaders?: Headers
): Promise<ServerSession | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const incomingHeaders = requestHeaders ?? (await headers());
  const cookie = incomingHeaders.get("cookie");

  if (!cookie) {
    return null;
  }

  const res = await fetch(`${apiUrl}/api/auth/get-session`, {
    method: "GET",
    headers: {
      cookie,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as ServerSession | null;
  if (!data?.user?.id) {
    return null;
  }

  return data;
}

export async function getonboardingstatus(
  requestheaders?: Headers
): Promise<boolean> {
  const apiurl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiurl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const incomingheaders = requestheaders ?? (await headers());
  const cookie = incomingheaders.get("cookie");

  if (!cookie) {
    return false;
  }

  const res = await fetch(`${apiurl}/api/onboarding/status`, {
    method: "GET",
    headers: {
      cookie,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return false;
  }

  const data = (await res.json()) as { completed?: boolean } | null;
  return Boolean(data?.completed);
}

