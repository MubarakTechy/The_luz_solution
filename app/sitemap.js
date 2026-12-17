import {SITE,services} from "@/lib/data";
import {posts} from "@/lib/posts";
export default function sitemap(){return ["","/services","/projects","/about","/contact","/faq","/blog","/privacy-policy","/terms-and-conditions",...posts.map(p=>"/blog/"+p.slug),...services.map(s=>"/services/"+s.slug)].map(p=>({url:SITE+p}))}
