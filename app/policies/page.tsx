import type { Metadata } from "next";
import { Banner } from "@/components/ui/bits";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Returns and policies" };
export default function Page() {
  return <><Banner organ="kidney" title={<>Returns and <i className="say">policies</i></>} text="A first draft. A lawyer and your pharmacist must read it before launch." /><article className="wrap doc pb-24 [&>*]:max-w-[68ch] text-[17px]">
    <h2>Returns</h2><p>Open the packet while the rider is there. If something is wrong, broken or out of date, give it back at once and you do not pay for it.</p><p>After that you have 3 days, as long as the strip, seal or pack is not opened. Medicine that must stay cold, such as insulin, can only go back at the door. For your health we cannot take back opened personal items, test kits or condoms.</p><p>Money paid online goes back the same way within 7 working days.</p>
    <h2>Prescriptions</h2><p>We follow the drug laws of Bangladesh. A registered pharmacist checks each prescription. We may call you or your doctor, and we do not send a medicine if the prescription is missing, too old or not clear.</p><p>We do not sell sleeping tablets, strong painkillers of the opioid group or other controlled medicine online.</p>
    <h2>Infant formula and feeders</h2><p>Breast milk is best for a baby. Following the Breast-milk Substitutes Act 2013, we do not advertise infant formula, feeders or teats, and there are no offers, codes or points on them.</p>
    <h2>Your information</h2><p>Your prescriptions and reports are private. Only the pharmacist, the doctor or the lab that helps you may see them. We never sell them. You can ask us to delete them at any time.</p><p>In this demo, everything you type stays in your own browser and is not sent anywhere.</p>
    <h2>Lab tests and doctors</h2><p>Tests are done by a licensed partner lab. A report is not a diagnosis, so read it with a doctor. Doctor calls are not for emergencies. In an emergency call 999.</p>
    <h2>Prices and points</h2><p>Medicine is never sold above the printed price. 1 point is worth ৳1. Points come with the delivery and go away if you return the order. Mohammadiya Plus does not renew by itself.</p>
    <h2>Contact</h2><p>{site.name}. {site.licence}. <span className="num">{site.phone}</span>, {site.email}.</p></article></>;
}
