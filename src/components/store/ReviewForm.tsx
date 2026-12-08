"use client";
import { useState } from "react";
import { saveReviewAction, deleteReviewAction } from "@/actions/review.actions";

export default function ReviewForm({ productId, initialRating=5, initialComment="", ownsReview=false }: { productId:string; initialRating?:number; initialComment?:string; ownsReview?:boolean }) {
  const [rating,setRating]=useState(initialRating);
  const [comment,setComment]=useState(initialComment);
  const [message,setMessage]=useState("");
  async function submit(e:React.FormEvent) {
    e.preventDefault();
    const result=await saveReviewAction(productId,{rating,comment});
    setMessage(result.message);
  }
  return <form onSubmit={submit} className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6"><h2 className="text-lg font-semibold">{ownsReview?"Edit your review":"Write a review"}</h2><label htmlFor="rating" className="mt-5 block text-sm font-bold">Rating</label><select id="rating" value={rating} onChange={(e)=>setRating(Number(e.target.value))} className="mt-2 rounded-lg border border-neutral-200 px-3 py-2">{[1,2,3,4,5].map((n)=><option key={n} value={n}>{n} star</option>)}</select><label htmlFor="comment" className="mt-5 block text-sm font-bold">Comment</label><textarea id="comment" value={comment} onChange={(e)=>setComment(e.target.value)} className="mt-2 w-full rounded-xl border border-neutral-200 px-4 py-3" required /><div className="mt-4 flex gap-3"><button className="rounded-full bg-neutral-950 px-5 py-2.5 font-bold text-white">Save review</button>{ownsReview&&<button type="button" onClick={async()=>{const r=await deleteReviewAction(productId);setMessage(r.message);}} className="text-sm text-neutral-500 underline">Delete</button>}</div>{message&&<p role="alert" className="mt-3 text-sm">{message}</p>}</form>;
}
