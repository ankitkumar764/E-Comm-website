import Link from "next/link";
export default function NotFound() { return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-semibold">Page not found</h1><Link href="/" className="mt-5 inline-block font-bold underline underline-offset-4">Go home</Link></div>; }
