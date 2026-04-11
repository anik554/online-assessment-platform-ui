import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export type UserRole = "EMPLOYER" | "CANDIDATE";

const AUTH_ROUTES = ["/login", "/register"];

const ROLE_ROUTES: Record<UserRole, RegExp[]> = {
  EMPLOYER: [/^\/employer(\/|$)/],
  CANDIDATE: [/^\/candidate(\/|$)/],
};

const DEFAULT_DASHBOARD: Record<UserRole, string> = {
  EMPLOYER: "/employer/dashboard",
  CANDIDATE: "/candidate/dashboard",
};

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const base64 = token.split(".")[1];
    if (!base64) return null;
    const json = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function isTokenExpired(payload: Record<string, unknown>): boolean {
  const exp = payload.exp;
  if (typeof exp !== "number") return false;
  return Date.now() / 1000 > exp;
}

function getRoleFromToken(token: string): UserRole | null {
  const payload = decodeJwtPayload(token);
  if (!payload) return null;
  if (isTokenExpired(payload)) return null;
  const role = payload.role;
  if (role === "EMPLOYER" || role === "CANDIDATE") return role;
  return null;
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.includes(pathname);
}

function getRouteOwner(pathname: string): UserRole | null {
  for (const [role, patterns] of Object.entries(ROLE_ROUTES) as [UserRole, RegExp[]][]) {
    if (patterns.some((p) => p.test(pathname))) return role;
  }
  return null;
}

function redirectTo(url: string, request: NextRequest): NextResponse {
  return NextResponse.redirect(new URL(url, request.url));
}

function clearAuthAndRedirect(request: NextRequest): NextResponse {
  const response = redirectTo("/login", request);
  response.cookies.delete("accessToken");
  response.cookies.delete("refreshToken");
  return response;
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname, searchParams } = request.nextUrl;
  const accessToken = request.cookies.get("accessToken")?.value ?? null;
  const userRole: UserRole | null = accessToken ? getRoleFromToken(accessToken) : null;

  if (accessToken && !userRole) {
    return clearAuthAndRedirect(request);
  }

  const isAuth = isAuthRoute(pathname);
  const routeOwner = getRouteOwner(pathname);

  if (pathname === "/") {
    if (userRole) return redirectTo(DEFAULT_DASHBOARD[userRole], request);
    return redirectTo("/login", request);
  }

  if (userRole && isAuth) {
    return redirectTo(DEFAULT_DASHBOARD[userRole], request);
  }

  if (!userRole && routeOwner !== null) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (userRole && routeOwner !== null && routeOwner !== userRole) {
    return redirectTo(DEFAULT_DASHBOARD[userRole], request);
  }

  if (userRole && isAuth) {
    const redirect = searchParams.get("redirect");
    if (redirect) {
      const owner = getRouteOwner(redirect);
      if (owner === null || owner === userRole) {
        return redirectTo(redirect, request);
      }
    }
    return redirectTo(DEFAULT_DASHBOARD[userRole], request);
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|\\.well-known).*)",
  ],
};