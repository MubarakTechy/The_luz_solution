import {Head,Faq,Cta,meta} from "@/components/ui";
import {faqs} from "@/lib/data";
export const metadata=meta("AC and Technical Services FAQ, Abuja | The Luz Solutions","Answers about AC sizing, cooling faults, leaks, servicing and service areas in Abuja.","/faq");
export default function P(){return <><Head title="Frequently asked questions" text="Straight answers about air conditioning and our other services." crumbs={[["FAQ","/faq"]]}/><div className="wrap sec"><Faq items={faqs}/></div><Cta/></>}
