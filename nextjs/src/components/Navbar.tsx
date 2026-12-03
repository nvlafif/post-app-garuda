"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  return (
    <div className="navbar bg-base-100 shadow-sm border-b border-base-300 px-4 md:px-8">
      <div className="flex-1">
        <Link
          href={user ? "/posts" : "/login"}
          className="btn btn-ghost text-xl font-bold text-primary"
        >
          PostManager
        </Link>
      </div>

      <div className="flex-none gap-2">
        {!loading && user ? (
          <>
            <Link href="/posts" className="btn btn-ghost btn-sm">
              Semua Post
            </Link>
            <Link href="/posts/create" className="btn btn-primary btn-sm">
              + Buat Post
            </Link>
            <div className="dropdown dropdown-end ml-2">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-outline btn-sm gap-2"
              >
                <span className="badge badge-primary badge-xs"></span>
                <span>{user.name}</span>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow border border-base-300"
              >
                <li className="menu-title text-xs truncate">{user.email}</li>
                <li>
                  <button
                    onClick={logout}
                    className="text-error font-medium mt-1"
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
              <Link href="/login" className="btn btn-ghost btn-sm">
                Sign In
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )
        )}
      </div>
    </div>
  );
}