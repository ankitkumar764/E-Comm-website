import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:justify-between">
        <p>© 2026 NexCart</p>
        <div className="flex gap-5"><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link><Link href="/about">About</Link></div>
      </div>
    </footer>
  );
}
