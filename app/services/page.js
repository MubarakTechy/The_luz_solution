import Link from "next/link";
import {Head,Photo,Cta,meta} from "@/components/ui";
import {services} from "@/lib/data";
export const metadata=meta("HVAC and Technical Services in Abuja | The Luz Solutions","Explore AC installation, repair, maintenance, electrical, plumbing and solar services in Abuja.","/services");
export default function P(){return <><Head title="HVAC services in Abuja" text="Air conditioning work, plus the electrical, plumbing and solar services around it." crumbs={[["Services","/services"]]}/>
<div className="wrap">{services.map(s=><section key={s.slug} className="grid gap-8 border-b border-navy/15 py-10 md:grid-cols-[2fr_1fr]"><div className="space-y-3"><h2>{s.title}</h2><p>{s.intro}</p><h3>Problems we help with</h3><ul className="list-disc pl-5">{s.problems.map(x=><li key={x}>{x}</li>)}</ul><p>{s.benefit}</p><div className="flex flex-wrap gap-3"><Link className="btn pri" href="/contact">Enquire now</Link><Link className="btn alt" href={"/services/"+s.slug}>About {s.name.replace(/^(?!AC)./,c=>c.toLowerCase())}</Link></div></div>{s.img&&<Photo name={s.img} alt={s.name+" work"}/>}</section>)}</div><Cta/></>}
