import Link from "next/link";
import { auth } from "@/auth";
import CartBadge from "@/components/store/CartBadge";
import LogoutButton from "@/components/store/LogoutButton";

export default async function Navbar() {
  const session = await auth();
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-neutral-950 text-sm font-bold text-white transition-transform group-hover:-rotate-6">N</span>
          <span className="text-xl font-bold tracking-tight text-neutral-950">NexCart</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm font-medium text-neutral-600 md:flex">
          <Link className="transition hover:text-neutral-950" href="/products">Shop</Link>
          <Link className="transition hover:text-neutral-950" href="/categories">Collections</Link>
          <Link className="transition hover:text-neutral-950" href="/about">About</Link>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CartBadge />
          {session?.user ? (
            <>
              <Link className="hidden rounded-full px-3 py-2 font-medium text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950 sm:block" href="/orders">Orders</Link>
              {session.user.role === "ADMIN" && <Link className="hidden rounded-full bg-neutral-950 px-4 py-2.5 font-semibold text-white sm:block" href="/admin">Admin</Link>}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link className="hidden px-3 py-2 font-semibold text-neutral-700 sm:block" href="/login">Login</Link>
              <Link className="rounded-full bg-neutral-950 px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-neutral-800" href="/register">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
