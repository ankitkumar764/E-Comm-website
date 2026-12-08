import Link from "next/link";
import { auth } from "@/auth";
import CartBadge from "@/components/store/CartBadge";
import LogoutButton from "@/components/store/LogoutButton";

export default async function Navbar() {
  const session = await auth();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-700">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">N</span>
          NexCart
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link className="hover:text-indigo-600" href="/products">Products</Link>
          <Link className="hover:text-indigo-600" href="/categories">Categories</Link>
          <Link className="hover:text-indigo-600" href="/about">About</Link>
        </div>
        <div className="flex items-center gap-3">
          <CartBadge />
          {session?.user ? (
            <>
              <Link href="/wishlist" className="text-sm">Wishlist</Link>
              <Link href="/orders" className="text-sm">Orders</Link>
              {session.user.role === "ADMIN" && <Link href="/admin" className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white">Admin</Link>}
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold">Login</Link>
              <Link href="/register" className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white">Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
