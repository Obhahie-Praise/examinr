import { NextRequest, NextResponse } from "next/server";
import { getServerSession, getonboardingstatus } from "@/lib/auth-server";

// add routes that require authentication and completed onboarding here
const protected_routes = ["/dashboard", "/study", "/reportbug"];

// onboarding pages (requires auth; blocked once onboarding is completed)
const onboarding_routes = [
  "/personal-information",
  "/academic-information",
  "/examination-goals",
  "/subjects",
];

// auth pages (redirected away if already signed in)
const auth_routes = ["/sign-in", "/sign-up"];

function matches_route(pathname: string, routes: string[]) {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const is_protected = matches_route(pathname, protected_routes);
  const is_onboarding = matches_route(pathname, onboarding_routes);
  const is_auth = matches_route(pathname, auth_routes);

  if (!is_protected && !is_onboarding && !is_auth) {
    return NextResponse.next();
  }

  const session = await getServerSession(request.headers);

  if (!session) {
    if (is_protected || is_onboarding) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
    return NextResponse.next();
  }

  const completed = await getonboardingstatus(request.headers);

  if (!completed) {
    if (is_protected || is_auth) {
      return NextResponse.redirect(
        new URL("/personal-information", request.url)
      );
    }
    return NextResponse.next();
  }

  if (is_onboarding || is_auth) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

