import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/auth";
import Link from "next/link";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    const headerList = await headers();
    const invokePath = headerList.get("x-invoke-path");
    const nextUrl = headerList.get("x-next-url");
    const referer = headerList.get("referer");
    let path = invokePath || nextUrl;
    if (!path && referer) {
      try { path = new URL(referer).pathname; } catch {}
    }
    path = path?.startsWith("/") ? path : "/account";
    redirect(`/login?callbackUrl=${encodeURIComponent(path)}`);
  }
  return <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 lg:grid-cols-[220px_1fr] lg:px-8"><aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-4"><p className="mb-3 px-3 text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">My account</p><nav className="space-y-1 text-sm"><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/orders">My orders</Link><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/wishlist">Wishlist</Link><Link className="block rounded-lg px-3 py-2.5 font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950" href="/account">Profile</Link></nav></aside><div>{children}</div></div>;
}
