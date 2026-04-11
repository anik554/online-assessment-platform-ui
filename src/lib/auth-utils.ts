export type UserRole = "EMPLOYER" | "CANDIDATE";

export type RouteConfig = {
  exact: string[];
  patterns: RegExp[];
};

export const authRoutes = ["/login", "/register"];

export const commonProtectedRoutes: RouteConfig = {
  exact: ["/my-profile", "/settings", "/change-password"],
  patterns: [],
};

export const employerProtectedRoutes: RouteConfig = {
  patterns: [/^\/employer/],  // /employer/dashboard, /employer/tests, etc.
  exact: [],
};

export const candidateProtectedRoutes: RouteConfig = {
  patterns: [/^\/candidate/],  // ✅ Fixed: was /^\/dashboard/ — should be /candidate/*
  exact: [],
};

export const isAuthRoute = (pathname: string): boolean => {
  return authRoutes.some((route) => route === pathname);
};

export const isRouteMatches = (pathname: string, routes: RouteConfig): boolean => {
  if (routes.exact.includes(pathname)) return true;
  return routes.patterns.some((pattern) => pattern.test(pathname));
};

export const getRouteOwner = (pathname: string): "EMPLOYER" | "CANDIDATE" | null => {
  if (isRouteMatches(pathname, employerProtectedRoutes)) return "EMPLOYER";
  if (isRouteMatches(pathname, candidateProtectedRoutes)) return "CANDIDATE";
  return null;
};

export const getDefaultDashboardRoute = (role: UserRole): string => {
  if (role === "EMPLOYER") return "/employer/dashboard";
  if (role === "CANDIDATE") return "/candidate/dashboard";
  return "/";
};

export const isValidRedirectForRole = (redirectPath: string, role: UserRole): boolean => {
  const routeOwner = getRouteOwner(redirectPath);
  if (routeOwner === null) return true;       // public route — always valid
  return routeOwner === role;                  // role-match required
};