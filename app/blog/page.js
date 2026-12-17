import Link from "next/link";
import {Head,Photo,Cta,meta} from "@/components/ui";
import {posts} from "@/lib/posts";
export const metadata=meta("AC Advice Blog, Abuja | The Luz Solutions","Practical guides on AC repair, servicing and installation.","/blog");
export default function P(){return <><Head title="AC advice" text="Practical guides for homes and businesses in Abuja." crumbs={[["Blog","/blog"]]}/><div className="wrap sec space-y-10">{posts.map(p=><Link key={p.slug} href={"/blog/"+p.slug} className="grid gap-6 md:grid-cols-[1fr_2fr] items-center group"><Photo name={p.img} alt="" className="aspect-[4/3]"/><div><h2 className="group-hover:underline">{p.title}</h2><p className="mt-3">{p.desc}</p></div></Link>)}</div><Cta/></>}
