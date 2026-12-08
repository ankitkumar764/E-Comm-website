"use client";
export default function ErrorPage({ reset }: { reset:()=>void }) { return <div className="mx-auto max-w-xl px-4 py-16 text-center"><h1 className="text-2xl font-bold">Something went wrong</h1><button onClick={reset} className="mt-5 rounded-full bg-neutral-950 px-5 py-2.5 font-bold text-white">Try again</button></div>; }
