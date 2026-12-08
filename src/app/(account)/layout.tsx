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
  return <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 md:grid-cols-[220px_1fr]"><aside className="h-fit rounded-xl border bg-white p-4"><p className="mb-4 font-bold">My account</p><nav className="space-y-2 text-sm"><Link className="block rounded px-2 py-2 hover:bg-slate-100" href="/orders">My orders</Link><Link className="block rounded px-2 py-2 hover:bg-slate-100" href="/wishlist">Wishlist</Link><Link className="block rounded px-2 py-2 hover:bg-slate-100" href="/account">Profile</Link></nav></aside><div>{children}</div></div>;
}
