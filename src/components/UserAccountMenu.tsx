"use client";

import { useState, useRef, useEffect } from "react";
import { useGAuth } from "../app/providers/FirebaseAuthContext";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { app, isFirebaseAvailable } from "../app/firebase/clientFirebaseInit";
import Link from "next/link";

export default function UserAccountMenu() {
  const { gauthUser, gauthLoading, isFirebaseEnabled } = useGAuth();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close the menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle logout
  const handleLogout = async () => {
    if (!isFirebaseAvailable() || !app) return;

    const auth = getAuth(app);
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // If Firebase is not configured, don't show the auth menu
  if (!isFirebaseEnabled) {
    return null;
  }

  // Show loading state while checking auth
  if (gauthLoading) {
    return <div className="w-8 h-8 rounded-full bg-muted animate-pulse"></div>;
  }

  // Show login button if user is not authenticated
  if (!gauthUser) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Sign In
      </Link>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 focus:outline-none"
      >
        <div className="w-10 h-10 rounded-full overflow-hidden border border-border bg-muted flex items-center justify-center">
          {gauthUser.photoURL ? (
            <img
              src={gauthUser.photoURL}
              alt={gauthUser.displayName || "User"}
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm font-medium text-foreground">
              {gauthUser.displayName?.charAt(0) ||
                gauthUser.email?.charAt(0) ||
                "U"}
            </span>
          )}
        </div>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-card rounded-md shadow-lg border border-border overflow-hidden z-10">
          <div className="p-4 border-b border-border">
            <p className="font-medium text-foreground">
              {gauthUser.displayName || "User"}
            </p>
            <p className="text-sm text-muted-foreground truncate">
              {gauthUser.email}
            </p>
          </div>

          <div className="p-2">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted rounded-md"
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
