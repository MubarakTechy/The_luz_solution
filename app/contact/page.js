import {Head,meta} from "@/components/ui";
import QuoteForm from "@/components/QuoteForm";
import {biz} from "@/lib/data";
export const metadata=meta("Contact The Luz Solutions | Request an HVAC Quote","Call or WhatsApp 0902 047 1432, or request a quote. Based in Wuse 2, Abuja.","/contact");
export default function P(){return <><Head title="Request a quote" text="Call, send a WhatsApp message or fill in the form." crumbs={[["Contact","/contact"]]}/>
<div className="wrap sec grid gap-10 md:grid-cols-2"><QuoteForm/><address className="not-italic space-y-4"><p><a className="btn pri" href={biz.tel}>Call {biz.phone}</a></p><p><a className="btn alt" href={biz.wa}>Chat on WhatsApp</a></p><p>{biz.address}</p>{biz.hours.map(h=><p key={h}>{h}</p>)}<a className="underline" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Adetokunbo Ademola Crescent, Wuse 2, Abuja")}>View the street on Google Maps</a></address></div></>}
