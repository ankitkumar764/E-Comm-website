import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:grid-cols-[1fr_auto] lg:px-8">
        <div><p className="text-lg font-bold text-neutral-950">NexCart</p><p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">Thoughtfully selected essentials for everyday life.</p></div>
        <div className="grid grid-cols-2 gap-12 text-sm text-neutral-600 sm:grid-cols-3"><Link className="hover:text-neutral-950" href="/products">Shop</Link><Link className="hover:text-neutral-950" href="/about">About</Link><Link className="hover:text-neutral-950" href="/contact">Contact</Link><Link className="hover:text-neutral-950" href="/terms">Terms</Link></div>
      </div>
      <div className="border-t border-neutral-100"><div className="mx-auto max-w-[1400px] px-5 py-5 text-xs text-neutral-400 lg:px-8">© 2026 NexCart. All rights reserved.</div></div>
    </footer>
  );
}
