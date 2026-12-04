"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="sticky top-0 z-30 bg-base-100/85 backdrop-blur-md border-b border-base-300/80">
      <div className="navbar container mx-auto max-w-5xl px-4 sm:px-6 py-3">
        <div className="flex-1">
          <Link
            href={user ? "/posts" : "/login"}
            className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold tracking-tight text-base-content hover:opacity-90 transition-opacity"
          >
            <span className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center font-black text-lg shadow-sm">
              P
            </span>
            <span>
              Post<span className="text-primary">Manager</span>
            </span>
          </Link>
        </div>

        <div className="flex-none flex items-center gap-2 sm:gap-3">
          {!loading && user ? (
            <>
              <Link
                href="/posts"
                className="btn btn-ghost rounded-xl font-semibold hidden sm:inline-flex"
              >
                Semua Post
              </Link>
              <Link
                href="/posts/create"
                className="btn btn-primary rounded-xl font-semibold shadow-sm"
              >
                + Buat Post
              </Link>
              <div className="dropdown dropdown-end ml-1">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost rounded-2xl px-2.5 gap-2.5 border border-base-300/80 bg-base-100 hover:bg-base-200"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center text-sm">
                    {userInitial}
                  </div>
                  <span className="font-semibold hidden md:inline">
                    {user.name}
                  </span>
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content bg-base-100 rounded-2xl z-[1] mt-3 w-60 p-2.5 shadow-xl border border-base-300"
                >
                  <li className="px-3 py-2 border-b border-base-200 mb-1">
                    <div className="flex flex-col items-start gap-0.5 pointer-events-none p-0">
                      <span className="font-bold text-base-content">
                        {user.name}
                      </span>
                      <span className="text-sm text-base-content/60 truncate max-w-full">
                        {user.email}
                      </span>
                    </div>
                  </li>
                  <li className="sm:hidden">
                    <Link href="/posts" className="rounded-xl font-medium">
                      Semua Post
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={logout}
                      className="text-error font-semibold rounded-xl mt-1"
                    >
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            !loading && (
              <>
                <Link
                  href="/login"
                  className="btn btn-ghost rounded-xl font-semibold"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="btn btn-primary rounded-xl font-semibold shadow-sm"
                >
                  Sign Up
                </Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  );
}