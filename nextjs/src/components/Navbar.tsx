"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function NavbarContent() {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();

  const isAllPostsActive = pathname === "/posts";
  const isMyPostsActive = pathname === "/posts/my";

  return (
    <header className="bg-base-100/85 backdrop-blur-md sticky top-0 z-40 border-b border-base-300/80">
      <div className="navbar max-w-5xl mx-auto px-4 sm:px-6 min-h-18">
        {/* Kiri: Brand Logo */}
        <div className="navbar-start">
          <Link
            href={user ? "/posts" : "/login"}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center font-black text-xl shadow-xs group-hover:scale-105 transition-transform">
              P
            </div>
            <span className="font-extrabold text-xl tracking-tight">
              Post<span className="text-primary">Manager</span>
            </span>
          </Link>
        </div>

        {/* Tengah: Menu Navigasi Utama */}
        {!loading && user && (
          <nav
            aria-label="Navigasi Post"
            className="navbar-center hidden md:flex items-center gap-2 bg-base-200/75 p-1.5 rounded-2xl border border-base-300/70"
          >
            <Link
              href="/posts"
              className={`px-4 py-2 rounded-xl text-base transition-all ${
                isAllPostsActive
                  ? "bg-primary/15 text-primary font-bold shadow-2xs"
                  : "text-base-content/75 font-semibold hover:text-base-content hover:bg-base-100/70"
              }`}
            >
              Semua Post
            </Link>
            <Link
              href="/posts/my"
              className={`px-4 py-2 rounded-xl text-base transition-all ${
                isMyPostsActive
                  ? "bg-primary/15 text-primary font-bold shadow-2xs"
                  : "text-base-content/75 font-semibold hover:text-base-content hover:bg-base-100/70"
              }`}
            >
              Post Saya
            </Link>
          </nav>
        )}

        {/* Kanan: Aksi & Profil */}
        <div className="navbar-end gap-2.5">
          {!loading && user ? (
            <>
              <Link
                href="/posts/create"
                className="btn btn-primary rounded-xl font-semibold shadow-xs"
              >
                + Buat Post
              </Link>

              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost rounded-2xl px-2.5 sm:px-3 border border-base-300/80 hover:bg-base-200/70 gap-2"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline font-semibold text-sm text-base-content">
                    {user.name}
                  </span>
                </div>
                <ul
                  tabIndex={0}
                  className="menu dropdown-content bg-base-100 rounded-2xl z-50 mt-2 w-56 p-2 shadow-xl border border-base-300/80 gap-1"
                >
                  <li className="menu-title px-3 py-1.5 text-xs">
                    {user.email}
                  </li>
                  <li className="md:hidden">
                    <Link
                      href="/posts"
                      className={`rounded-xl font-semibold ${
                        isAllPostsActive ? "bg-primary/15 text-primary font-bold" : ""
                      }`}
                    >
                      Semua Post
                    </Link>
                  </li>
                  <li className="md:hidden">
                    <Link
                      href="/posts/my"
                      className={`rounded-xl font-semibold ${
                        isMyPostsActive ? "bg-primary/15 text-primary font-bold" : ""
                      }`}
                    >
                      Post Saya
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={logout}
                      className="text-error font-semibold rounded-xl hover:bg-error/10"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            !loading && (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className={`btn btn-ghost rounded-xl font-semibold ${
                    pathname === "/login" ? "bg-primary/15 text-primary" : ""
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="btn btn-primary rounded-xl font-semibold shadow-xs"
                >
                  Sign Up
                </Link>
              </div>
            )
          )}
        </div>
      </div>
    </header>
  );
}

function NavbarFallback() {
  return (
    <header className="bg-base-100/85 backdrop-blur-md sticky top-0 z-40 border-b border-base-300/80">
      <div className="navbar max-w-5xl mx-auto px-4 sm:px-6 min-h-18">
        <div className="navbar-start">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-content flex items-center justify-center font-black text-xl shadow-xs">
              P
            </div>
            <span className="font-extrabold text-xl tracking-tight">
              Post<span className="text-primary">Manager</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<NavbarFallback />}>
      <NavbarContent />
    </Suspense>
  );
}