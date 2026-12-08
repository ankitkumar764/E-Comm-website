import Link from "next/link";
export default function OrderNotFound() {
  return <div className="mx-auto max-w-xl px-4 py-20 text-center"><h1 className="text-3xl font-semibold">Order not found</h1><p className="mt-3 text-neutral-500">The order may not exist or may belong to another account.</p><Link href="/orders" className="mt-5 inline-block font-bold underline underline-offset-4">View my orders</Link></div>;
}
