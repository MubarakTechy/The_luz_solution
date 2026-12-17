import Link from "next/link";
import Image from "next/image";
import {Phone,MessageCircle} from "lucide-react";
import {biz,SITE} from "@/lib/data";
export const meta=(title,description,path)=>({title,description,alternates:{canonical:path},openGraph:{title,description,url:path,siteName:biz.name,locale:"en_NG",type:"website",images:["/img/cassette.webp"]},twitter:{card:"summary_large_image",title,description,images:["/img/cassette.webp"]}});
export const Ld=({data})=><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org",...data}).replace(/</g,"\\u003c")}}/>;
export const stock=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=75`;
export const Photo=({name,alt,className="aspect-[4/5]",priority})=>{const c="absolute inset-0 h-full w-full object-cover";return <div className={"relative overflow-hidden rounded-3xl "+className}>{name.startsWith("photo-")?<img src={stock(name)} alt={alt} className={c} loading={priority?"eager":"lazy"}/>:<Image src={`/img/${name}.webp`} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" priority={priority}/>}</div>};
export const Banner=({img,children,className=""})=><section className="px-3 pt-3"><div className={"relative overflow-hidden rounded-[2rem] bg-navy text-white "+className}><img src={stock(img)} alt="" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/20"/><div className="relative wrap w-full py-16 space-y-6">{children}</div></div></section>;
export const Buttons=()=><div className="flex flex-wrap gap-3"><Link className="btn pri" href="/contact"><span className="dot" aria-hidden>↗</span><span className="pl-4">Request a quote</span></Link><a className="btn alt" href={biz.tel}><Phone size={18}/>Call us</a><a className="btn alt" href={biz.wa}><MessageCircle size={18}/>WhatsApp</a></div>;
export const Cta=()=><div className="pb-3"><Banner img="photo-1776860150250-757406c52438"><h2 className="max-w-xl">Ready for a cooler, better working space?</h2><p>Tell us what you need and where you are in Abuja.</p><Buttons/></Banner></div>;
export function Head({title,text,crumbs=[]}){const all=[["Home","/"],...crumbs];return <Banner img="photo-1759772238012-9d5ad59ae637"><nav aria-label="Breadcrumb" className="text-sm flex flex-wrap gap-2">{all.map(([n,h],i)=><span key={h}>{i>0&&"/ "}<Link className="underline" href={h}>{n}</Link></span>)}</nav>
<h1 className="max-w-3xl">{title}</h1><p className="max-w-2xl text-lg">{text}</p>
<Ld data={{"@type":"BreadcrumbList",itemListElement:all.map(([name,h],i)=>({"@type":"ListItem",position:i+1,name,item:SITE+h}))}}/></Banner>}
export const Faq=({items})=><div className="max-w-3xl divide-y divide-navy/15">{items.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="pt-2">{a}</p></details>)}</div>;
