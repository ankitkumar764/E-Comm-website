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
  return <form onSubmit={submit} className="mt-5 rounded-xl border bg-white p-5"><h2 className="font-bold">{ownsReview?"Edit your review":"Write a review"}</h2><label htmlFor="rating" className="mt-3 block text-sm font-semibold">Rating</label><select id="rating" value={rating} onChange={(e)=>setRating(Number(e.target.value))} className="mt-1 rounded-lg border px-3 py-2">{[1,2,3,4,5].map((n)=><option key={n} value={n}>{n} star</option>)}</select><label htmlFor="comment" className="mt-3 block text-sm font-semibold">Comment</label><textarea id="comment" value={comment} onChange={(e)=>setComment(e.target.value)} className="mt-1 w-full rounded-lg border px-3 py-2" required /><div className="mt-3 flex gap-3"><button className="rounded-lg bg-indigo-600 px-4 py-2 font-bold text-white">Save review</button>{ownsReview&&<button type="button" onClick={async()=>{const r=await deleteReviewAction(productId);setMessage(r.message);}} className="text-rose-600">Delete</button>}</div>{message&&<p role="alert" className="mt-3 text-sm">{message}</p>}</form>;
}
