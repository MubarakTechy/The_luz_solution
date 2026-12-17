import Link from "next/link";
import {notFound} from "next/navigation";
import {Head,Photo,Cta,Ld,Faq,meta} from "@/components/ui";
import {services,serviceFaqs,biz,SITE} from "@/lib/data";
export const dynamicParams=false;
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
const find=p=>services.find(s=>s.slug===p.slug);
export async function generateMetadata({params}){const s=await find(await params);return s?meta(`${s.title} | ${biz.name}`,s.desc,"/services/"+s.slug):{}}
export default async function P({params}){const s=await find(await params);if(!s)notFound();return <>
<Head title={s.title} text={s.intro} crumbs={[["Services","/services"],[s.name,"/services/"+s.slug]]}/>
<div className="wrap sec grid gap-10 md:grid-cols-[2fr_1fr]"><div className="space-y-6"><h2>Common problems</h2><ul className="list-disc pl-5">{s.problems.map(x=><li key={x}>{x}</li>)}</ul><h2>What the service involves</h2><ol className="list-decimal pl-5">{s.steps.map(x=><li key={x}>{x}</li>)}</ol><h2>Good to know</h2><p>{s.benefit}</p><h2>Questions about {s.name.toLowerCase().replace("ac ","AC ")}</h2><Faq items={serviceFaqs[s.slug]}/><h2>How to request help</h2><p>Call {biz.phone}, send a WhatsApp message or use our <Link className="underline" href="/contact">quote form</Link>. Include your area and a photo if you can.</p>
<p>Related: {s.related.map(r=><Link key={r} className="mr-4 underline" href={"/services/"+r}>{services.find(x=>x.slug===r).title}</Link>)}</p></div>{s.img&&<Photo name={s.img} alt={s.name+" work"} className="aspect-[4/5] self-start md:sticky md:top-28"/>}</div>
<Ld data={{"@type":"Service",name:s.title,description:s.desc,url:SITE+"/services/"+s.slug,areaServed:biz.areas,provider:{"@id":SITE+"/#business"}}}/><Cta/></>}
