"use client";

import React from "react";
import { Button } from "./ui/button";
import { LayoutDashboard } from "lucide-react";
import Link from "next/link";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { useStoreUser } from "@/hooks/use-store-user";
import { BarLoader } from "react-spinners";
import { Authenticated, Unauthenticated } from "convex/react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const { isLoading } = useStoreUser();
  const path = usePathname();

  return (
    <header className="fixed top-0 w-full border-b bg-white/90 backdrop-blur z-50 supports-[backdrop-filter]:bg-white/70">
      <nav className="w-full px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logos/splitsyncc.png"
            alt="splitsyncc Logo"
            width={200}
            height={60}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Nav links only on landing */}
        {path === "/" && (
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="#features"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
            >
              Features
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
            >
              How It Works
            </Link>
          </div>
        )}

        {/* Auth controls */}
        <div className="flex items-center gap-4">
          <Authenticated>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="hidden md:inline-flex items-center gap-2 border-gray-200 hover:border-indigo-300 hover:text-indigo-700 transition"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Button>

              <Button
                variant="ghost"
                className="md:hidden w-10 h-10 p-0 hover:bg-indigo-50"
              >
                <LayoutDashboard className="h-4 w-4 text-indigo-700" />
              </Button>
            </Link>

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                  userButtonPopoverCard: "shadow-xl",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
              afterSignOutUrl="/"
            />
          </Authenticated>

          <Unauthenticated>
            <SignInButton>
              <Button variant="ghost" className="hover:bg-indigo-50 hover:text-indigo-700">
                Sign In
              </Button>
            </SignInButton>

            <SignUpButton>
              <Button className="border-none text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 hover:opacity-90 shadow-md">
                Get Started
              </Button>
            </SignUpButton>
          </Unauthenticated>
        </div>
      </nav>

      {/* Loading bar */}
      {isLoading && <BarLoader width={"100%"} color="#6366f1" />}
    </header>
  );
}