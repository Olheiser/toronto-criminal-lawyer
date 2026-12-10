import React from "react";
import styles from "@/styles/Subpage.module.css";
import LeadForm from "@/app/components/LeadForm";
import PageHeader from "@/app/components/PageHeader";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Theft Charges in Toronto | Nicholas Robinson Criminal Lawyer",
  description: "Learn about theft charges in Toronto, including theft under and over $5,000, potential penalties, defences and legal options. Request a free consultation.",
};

export default function Page() {
    return (
        <main className={styles.pageBody}>
            <PageHeader title="Theft"/>
            <div className={styles.pageContainer}>
                <article className={styles.pageContent}>
                    <p>Under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-322.html">Section 322 of the Criminal Code</a>, theft is a criminal offence involving the fraudulent taking or use of property without a right to do so, with the intention of:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li>Temporarily or permanently depriving someone of their property or interest in that property.</li>
                        <li>Using the property as security or collateral.</li>
                        <li>Giving the property to someone else under a condition for its return that may be impossible to fulfil.</li>
                        <li>Dealing with the property in a way that prevents it from being returned in its original condition.</li>
                    </ul>
                    <p className={styles.contentBreak}>To establish the offence, the Crown must prove the required criminal intent. Whether the accused knew the property belonged to someone else, had permission to take it, or honestly believed they were entitled to it may be relevant to determining whether theft occurred.</p>
                    <p className={styles.contentBreak}><strong>Nicholas Robinson provides criminal defence representation for individuals facing theft charges in Toronto.</strong> Dial <a href="tel:6473722661">(647) 372-2661</a> to request a free consultation with a criminal lawyer.</p>

                    <h2>Theft Under $5,000 vs. Theft Over $5,000</h2>
                    <p>Under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-334.html">Section 334 of the Criminal Code</a>, the value of the property involved is relevant to how a theft offence is classified. Two common categories of theft are:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li><strong>Theft Under $5,000:</strong> Theft involving property valued at $5,000 or less.</li>
                        <li><strong>Theft Over $5,000:</strong> Theft involving property valued at more than $5,000.</li>
                    </ul>
                    <p className={styles.contentBreak}>Both categories are hybrid offences. The distinction between these charges affects the potential penalties and how the criminal proceedings may be conducted. Special rules apply to theft of certain property, such as wills and motor vehicles.</p>

                    <h2>Potential Penalties for a Theft Charge</h2>
                    <p className={styles.contentBreak}>The potential penalties for theft under Section 334 of the Criminal Code depend in part on the value of the property involved and how the Crown prosecutes the offence. The general maximum penalties for summary conviction offences are set out in <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-787.html">Section 787 of the Criminal Code</a>.</p>

                    <h3>Penalties for Theft Under $5,000</h3>
                    <p className={styles.contentH3Break}>Theft under $5,000 is a hybrid offence, meaning the Crown can choose between two methods of prosecution: summary conviction or indictment.</p>
                    <p>The maximum penalties are:</p>
                    <ul className={`${styles.contentList} ${styles.contentH3Break}`}>
                        <li><strong>Summary conviction:</strong> Up to two years less a day in jail and/or a $5,000 fine.</li>
                        <li><strong>Indictment:</strong> Up to two years&apos; imprisonment.</li>
                    </ul>

                    <h3>Penalties for Theft Over $5,000</h3>
                    <p className={styles.contentH3Break}>Theft over $5,000 is also a hybrid offence, meaning the Crown can proceed by summary conviction or indictment.</p>
                    <p>The maximum penalties are:</p>
                    <ul className={`${styles.contentList} ${styles.contentH3Break}`}>
                        <li><strong>Summary conviction:</strong> Up to two years less a day in jail and/or a $5,000 fine.</li>
                        <li><strong>Indictment:</strong> Up to 10 years&apos; imprisonment.</li>
                    </ul>

                    <h3>Available Dispositions for Theft Charges</h3>
                    <p>There is no mandatory minimum sentence for theft under Section 334 of the Criminal Code. Different rules may apply to specific theft offences, such as motor vehicle theft under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-333.1.html">Section 333.1</a>. Depending on the circumstances and applicable legal requirements, possible outcomes may include:</p>
                    <ul className={`${styles.contentList} ${styles.contentH3Break}`}>
                        <li>An absolute or conditional discharge.</li>
                        <li>A suspended sentence with probation.</li>
                        <li>A fine.</li>
                        <li>Custody.</li>
                        <li>Custody of two years or less combined with probation.</li>
                        <li>Custody combined with a fine.</li>
                        <li>A fine combined with probation.</li>
                        <li>A conditional sentence (a sentence of imprisonment served in the community under court-ordered conditions).</li>
                    </ul>
                    <p className={styles.contentH3Break}>A conditional sentence may be available for both theft under $5,000 and theft over $5,000. Under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-742.1.html">Section 742.1 of the Criminal Code</a>, the term of imprisonment must be less than two years, the court must be satisfied that serving the sentence in the community would not endanger public safety and would be consistent with sentencing principles, and the other statutory eligibility requirements must be met.</p>
                    <p className={styles.contentH3Break}>The court may also impose a restitution order, requiring you to compensate the affected person for certain financial losses, such as the value of stolen property that was not returned, subject to the requirements of <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-738.html">Section 738 of the Criminal Code</a>.</p>
                    <p className={styles.contentH3Break}>Factors such as a previous criminal record for similar offences, a breach of trust, whether the property was recovered, and the ability to compensate its owner may be relevant to sentencing.</p>
                    <p className={styles.contentBreak}><strong>Concerned about the penalties for theft?</strong> Call <a href="tel:6473722661">(647) 372-2661</a> to discuss the possible consequences of your charge and your legal options with a criminal lawyer.</p>

                    <h2>Potential Defences Against Theft Charges</h2>
                    <p>Depending on the circumstances, several defence arguments may be available to someone charged with theft:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li><strong>Lack of Intent:</strong> The accused may argue that they did not intend to steal the property. For example, they may have genuinely forgotten that they were carrying an item.</li>
                        <li><strong>Honest but Mistaken Belief:</strong> The accused may have genuinely believed that the property belonged to them, even if that belief was incorrect.</li>
                        <li><strong>Payment for the Property:</strong> The accused may argue that they had already paid for the property and were entitled to take it.</li>
                        <li><strong>Permission or Consent:</strong> The accused may argue that the property was given to them or that they had permission to take it.</li>
                    </ul>
                    <p className={styles.contentBreak}>The circumstances of each case determine which defence arguments may be available. Questions concerning the ownership of the property, its value, the accused&apos;s intentions, and the evidence identifying the accused may all be relevant to the defence.</p>
                    <p className={styles.contentBreak}><strong>Believe you took something by mistake or had permission to take it?</strong> Call <a href="tel:6473722661">(647) 372-2661</a> to discuss whether these circumstances could be relevant to your defence.</p>

                    <h2>Frequently Asked Questions About Theft Charges</h2>
                    <h3>Can I Be Charged With Shoplifting Without Leaving the Store?</h3>
                    <p className={styles.contentH3Break}>Yes. A theft offence can occur before you leave a store. Moving an item with the required intention to steal it may be sufficient to establish the offence.</p>

                    <h3>Can I Still Be Charged With Theft if I Return the Property?</h3>
                    <p className={styles.contentH3Break}>Yes. Returning property does not necessarily mean that a theft offence has not occurred. Theft can involve temporarily depriving someone of their property, rather than permanently taking it.</p>

                    <h3>Can I Be Charged With Theft if I Did Not Conceal the Property?</h3>
                    <p className={styles.contentH3Break}>Yes. The Criminal Code does not require property to be taken secretly or concealed for the conduct to constitute theft.</p>

                    <h3>Can Using Money for an Unintended Purpose Constitute Theft?</h3>
                    <p className={styles.contentBreak}>In some circumstances, yes. If you are entrusted with money for a particular purpose and intentionally use it for a different purpose, your conduct may constitute theft.</p>

                    <h2>Facing Theft Charges? Understand Your Legal Options</h2>
                    <p className={styles.contentBreak}>Being charged with theft can be overwhelming, particularly if you are unfamiliar with the criminal justice system. A discussion with a criminal defence lawyer can help you understand the allegations, what the Crown must prove, the potential consequences of a conviction, and which defence arguments may be relevant to your circumstances.</p>

                    <h3>Speak With a Toronto Criminal Defence Lawyer</h3>
                    <p className={styles.contentBreak}>If you are facing theft or shoplifting charges in Toronto, Nicholas Robinson Criminal Lawyer is here to help you understand your legal options and the next steps. Call <a href="tel:6473722661">(647) 372-2661</a> to request a free consultation and discuss your case with a criminal defence lawyer.</p>
                    <p><strong>Disclaimer:</strong> <em>This page provides general legal information only and does not constitute legal advice. Every case is different. Speak with a qualified criminal defence lawyer about your specific circumstances.</em></p>
                </article>
                <aside className={styles.form}>
                    <LeadForm />
                </aside>
            </div>
        </main>
    );
}
