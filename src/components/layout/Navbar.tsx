import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import Image from "next/image";
import { getAuthSession } from "@/lib/auth/auth";

export default async function Navbar() {
  const session = await getAuthSession();

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                alt="akij logo"
                src="/akij-logo.png"
                width={120}
                height={120}
                className="h-14 w-auto"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center">
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              AKIJ RESOURCE
            </span>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {session.isAuthenticated && (
              <>
                <Link
                  href={session.role === "EMPLOYER" ? "/dashboard" : "/exams"}
                  className="text-sm font-medium hover:text-blue-600 transition-colors"
                >
                  {session.role === "EMPLOYER" ? "Dashboard" : "Exams"}
                </Link>
              </>
            )}

            {session.isAuthenticated && (
              <>
                <Link
                  href="/exams"
                  className="text-sm font-medium hover:text-blue-600"
                >
                  Available Exams
                </Link>
                <Link
                  href="/my-submissions"
                  className="text-sm font-medium hover:text-blue-600"
                >
                  My Submissions
                </Link>
              </>
            )}

            {/* User Info + Logout */}
            {session.isAuthenticated && (
              <form action="/api/auth/logout" method="POST">
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </Button>
              </form>
            )}

            {!session.isAuthenticated && (
              <Link href="/login">
                <Button className="bg-purple-600 hover:bg-purple-700">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
