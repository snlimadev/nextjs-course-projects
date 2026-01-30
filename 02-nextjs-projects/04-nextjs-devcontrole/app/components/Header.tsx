"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { FiUser, FiLogOut, FiLoader, FiLock } from "react-icons/fi";

export function Header() {
  const { status } = useSession();

  const handleLogin = async () => {
    await signIn();
  };

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <header
      className="w-full flex items-center px-2 py-4 bg-white text-black h-20
        shadow-sm"
    >
      <div
        className="w-full flex items-center justify-between max-w-7xl mx-auto"
      >
        <Link href="/" className="pl-1">
          <h1 className="font-bold text-2xl hover:tracking-widest duration-300">
            <span className="text-blue-500">DEV</span> CONTROLE
          </h1>
        </Link>

        {status === "loading" && (
          <FiLoader size={26} color="#4b5563" className="animate-spin" />
        )}

        {status === "unauthenticated" && (
          <button onClick={handleLogin} className="cursor-pointer" >
            <FiLock size={26} color="#4b5563" />
          </button>
        )}

        {status === "authenticated" && (
          <div className="flex items-baseline gap-4">
            <Link href="/dashboard">
              <FiUser size={26} color="#4b5563" />
            </Link>

            <button onClick={handleLogout} className="cursor-pointer">
              <FiLogOut size={26} color="#EF4444" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}