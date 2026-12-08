"use client";
export default function AccountError({ reset }: { reset:()=>void }) { return <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center"><h1 className="text-xl font-bold">Could not load account data</h1><button onClick={reset} className="mt-4 rounded-full bg-neutral-950 px-5 py-2.5 font-bold text-white">Retry</button></div>; }
