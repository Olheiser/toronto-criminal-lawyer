import React from "react";
import Link from "next/link";
import styles from "@/styles/Subpage.module.css";

export default function PostBody() {
    return (
        <>
            <p><a href="https://www.thestar.com/politics/provincial/ford-government-demands-criminal-code-changes-for-home-invasions/article_709795c0-02cb-498b-b0c8-594847c15df0.html">Ontario Premier Doug Ford&apos;s government is calling on the federal government to amend the Criminal Code to strengthen and clarify the legal protections available to homeowners facing violent home invasions</a>. The request has drawn renewed attention following the recent <a href="https://www.al.com/life/2026/12/musician-39-fatally-shot-during-home-invasion.html">shooting death of Toronto musician Michael Eckert</a> in his home. In a letter dated November 27, 2026, Ontario Attorney General Doug Downey and Solicitor General Michael Kerzner cited Toronto police figures reporting 120 home invasions in 2026, representing a 30% increase over the same period in 2025.</p>
            <p>The Ontario government is requesting three changes to the Criminal Code. First, it wants legislation to expressly confirm that homeowners have no duty to retreat from their homes before relying on self-defence. Second, it is asking Ottawa to explicitly recognize the circumstances of a home invasion when assessing whether defensive actions were reasonable. Third, it is calling for federal, provincial, and territorial cooperation to establish consistent guidance for assessing self-defence claims involving home invasions.</p>
            <p className={styles.contentBreak}>The proposed changes would maintain the existing requirement that defensive actions be reasonable while giving greater recognition to the circumstances homeowners may face during a violent intrusion. The provincial government has also requested clearer public information about homeowners&apos; legal rights. The letter was addressed to federal Justice Minister Sean Fraser and Public Safety Minister Gary Anandasangaree.</p>

            <h2>What Does Canadian Law Currently Say About Defending Your Home?</h2>
            <p>Under <strong><a href="https://lois-laws.justice.gc.ca/eng/acts/C-46/section-35.html">section 35 of the Criminal Code</a></strong>, Canadians may use reasonable force to protect their property, including their homes, in certain circumstances. This protection can apply when someone reasonably believes that another person is unlawfully entering their property, attempting to take it, or causing damage.</p>
            <p>However, <strong>the use of force must be reasonable in the circumstances</strong>. For example, reasonable force may be used to prevent an unlawful entry or remove a trespasser. The law does not provide homeowners with an unrestricted right to use force against an intruder.</p>
            <p className={styles.contentBreak}>Whether a homeowner&apos;s actions qualify as a lawful defence of property depends on the specific circumstances. <a href="https://lois-laws.justice.gc.ca/eng/acts/C-46/section-35.html">Section 35 also contains exceptions</a>. For example, the defence does not apply when the person claiming it has no claim of right to the property and the other person is legally entitled to possess it.</p>

            <h2>Facing Criminal Charges After Defending Your Home?</h2>
            <p>If you&apos;re facing criminal charges after using force to protect yourself, your family, or your property, understanding your <Link href="/criminal-process/your-rights">legal rights</Link> and options is important. A criminal defence lawyer can review the circumstances of the incident and assess whether self-defence or defence of property may apply to your case. Call Nicholas Robinson Criminal Lawyer at <a href="tel:6473722661">(647) 372-2661</a> to request a consultation and discuss your legal options.</p>
        </>
    );
}
