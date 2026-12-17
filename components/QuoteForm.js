"use client";
import {useState} from "react";
import {biz,services} from "@/lib/data";
export default function QuoteForm(){const[state,set]=useState({});
const send=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
if(d.phone.replace(/\D/g,"").length<10)return set({error:"Enter a phone number with at least 10 digits."});
const url=`${biz.wa}?text=${encodeURIComponent(`Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email||"-"}\nService: ${d.service}\n${d.message}`)}`;set({url});window.open(url,"_blank","noopener")};
const c="w-full rounded-xl border border-navy/30 p-3";return <form onSubmit={send} className="space-y-4">
{[["name","Your name","text",true],["phone","Phone number","tel",true],["email","Email (optional)","email",false]].map(([n,l,t,r])=><label key={n} className="block font-semibold">{l}<input name={n} type={t} required={r} className={c}/></label>)}
<label className="block font-semibold">Service<select name="service" className={c}>{services.map(s=><option key={s.slug}>{s.name}</option>)}</select></label>
<label className="block font-semibold">Message<textarea name="message" required rows={4} className={c}/></label>
<button className="btn pri">Send on WhatsApp</button>
<p role="status">{state.error}{state.url&&<>Your message is ready. Press send in WhatsApp. <a className="underline" href={state.url}>WhatsApp did not open?</a></>}</p></form>}
