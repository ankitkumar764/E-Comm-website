"use client";
export default function AccountError({ reset }: { reset:()=>void }) { return <div className="rounded-xl border bg-white p-8 text-center"><h1 className="text-xl font-bold">Could not load account data</h1><button onClick={reset} className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 font-bold text-white">Retry</button></div>; }
