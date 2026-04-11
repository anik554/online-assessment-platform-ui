"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/auth/useAuth";   // ← Changed to useLogout
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

const UserLogout = () => {
  const { mutate: logout, isPending } = useLogout();   // ← Use logout hook
  const router = useRouter();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        // Optional: Force refresh or redirect after successful logout
        router.push("/login");
        router.refresh(); // Refresh server components if needed
      },
      onError: (error) => {
        console.error("Logout failed:", error);
        // You can show a toast here if you have a toast system
      },
    });
  };

  return (
    <Button
      type="button"                    // Changed from submit
      variant="ghost"
      size="sm"
      onClick={handleLogout}           // Added onClick
      disabled={isPending}
      className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
    >
      <LogOut size={18} />
      {isPending ? "Logging out..." : "Logout"}
    </Button>
  );
};

export default UserLogout;