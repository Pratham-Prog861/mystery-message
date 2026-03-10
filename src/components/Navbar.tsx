"use client";
import React from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "./ui/button";
import { User } from "next-auth";
import { Mail, LogOut, LayoutDashboard, LogIn } from "lucide-react";
import { Skiper26, ThemeToggleButton } from "./ui/skiper-ui/skiper26";

function Navbar() {
  const { data: session } = useSession();
  const user: User = session?.user;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/60 backdrop-blur-xl transition-all">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-primary to-cyan-400">
            Mystery Message
          </span>
        </Link>

        <div className="flex items-center space-x-4">
          {session ? (
            <div className="flex items-center space-x-6">
              <span className="hidden md:block text-sm font-medium text-muted-foreground">
                Hello,{" "}
                <span className="text-foreground">
                  {user.username || user.email}
                </span>
              </span>
              <div className="flex items-center space-x-2">
                <Link href="/dashboard">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="hidden md:flex items-center space-x-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Button>
                </Link>
                <Button
                  onClick={() => signOut()}
                  variant="outline"
                  size="sm"
                  className="border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          ) : (
            <Link href="/sign-in">
              <Button
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all space-x-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </Button>
            </Link>
          )}
          <ThemeToggleButton variant="circle" start="center" blur={true} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
