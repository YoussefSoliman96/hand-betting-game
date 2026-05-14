import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const authToken = request.cookies.get("auth-token")?.value;
  const path = request.nextUrl.pathname;

  // Check if the path is the login page
  const isLoginPage = path.startsWith("/login");

  // Redirect authenticated users away from login page
  if (isLoginPage && authToken) {
    const url = new URL("/", request.url);
    return NextResponse.redirect(url);
  }

  // Define protected routes that require authentication
  const protectedRoutes = ["/app"];
  const isProtectedRoute = protectedRoutes.some((route) =>
    path.startsWith(route)
  );

  if (isProtectedRoute && !authToken) {
    // User is not authenticated and trying to access a protected route
    const url = new URL("/login", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Configure which paths the middleware should run for
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
