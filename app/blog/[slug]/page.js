import {notFound} from "next/navigation";
import {Head,Photo,Cta,Ld,meta} from "@/components/ui";
import {posts} from "@/lib/posts";
import {SITE,biz} from "@/lib/data";
export const dynamicParams=false;
export const generateStaticParams=()=>posts.map(({slug})=>({slug}));
const find=async params=>{const{slug}=await params;return posts.find(p=>p.slug===slug)};
export async function generateMetadata({params}){const p=await find(params);return p?meta(p.title+" | "+biz.name,p.desc,"/blog/"+p.slug):{}}
export default async function P({params}){const p=await find(params);if(!p)notFound();return <><Head title={p.title} text={p.desc} crumbs={[["Blog","/blog"],[p.title,"/blog/"+p.slug]]}/><article className="wrap sec max-w-3xl space-y-5"><Photo name={p.img} alt="" className="aspect-video"/>{p.body.map(([h,t])=><section key={h}><h2 className="!text-2xl">{h}</h2><p className="pt-2 text-lg">{t}</p></section>)}</article><Ld data={{"@type":"Article",headline:p.title,description:p.desc,url:SITE+"/blog/"+p.slug,author:{"@type":"Organization",name:biz.name}}}/><Cta/></>}
