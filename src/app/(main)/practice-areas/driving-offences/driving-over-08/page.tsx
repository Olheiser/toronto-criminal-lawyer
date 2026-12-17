import React from "react";
import styles from "@/styles/Subpage.module.css";
import LeadForm from "@/app/components/LeadForm";
import PageHeader from "@/app/components/PageHeader";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driving Over .08 | Nicholas Robinson Criminal Lawyer",
  description: "Facing a driving over .08 charge in Toronto? Learn about potential penalties, available defences, and how a criminal defence lawyer can help.",
};

export default function Page() {
    return (
        <main className={styles.pageBody}>
            <PageHeader title="Driving Over .08"/>
            <div className={styles.pageContainer}>
                <article className={styles.pageContent}>
                    <p className={styles.contentBreak}>Under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-320.14.html">Section 320.14(1)(b) of the <em>Criminal Code</em></a>, <strong>driving over .08</strong> is a criminal offence involving having a blood alcohol concentration (BAC) of 80 milligrams of alcohol per 100 millilitres of blood or higher within two hours of operating a vehicle.</p>
                    <p className={styles.contentBreak}>Driving over .08 and impaired driving are separate criminal offences. While impaired driving concerns whether alcohol or drugs affected your ability to operate a vehicle, an over .08 charge focuses on your blood alcohol concentration. You do not have to show signs of impairment to be charged with driving over .08.</p>
                    <p className={styles.contentBreak}>Nicholas Robinson Criminal Lawyer provides criminal defence representation for individuals facing driving over .08 charges in Toronto. Dial <a href="tel:6473722661">(647) 372-2661</a> for a free consultation with a criminal lawyer.</p>

                    <h2>Potential Penalties for a Driving Over .08 Charge</h2>
                    <p className={styles.contentBreak}>Driving over .08 is a <strong>hybrid offence</strong>, meaning the Crown can choose to proceed by summary conviction or by indictment. A conviction carries mandatory minimum penalties that vary depending on your blood alcohol concentration and previous convictions for qualifying offences.</p>

                    <h3>First Offence</h3>
                    <p>Under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-320.19.html">Section 320.19 of the <em>Criminal Code</em></a>, the mandatory minimum fines for a first driving over .08 conviction are:</p>
                    <ul className={styles.contentList}>
                        <li><strong>BAC of 80 to 119 mg per 100 mL of blood:</strong> $1,000 fine.</li>
                        <li><strong>BAC of 120 to 159 mg per 100 mL of blood:</strong> $1,500 fine.</li>
                        <li><strong>BAC of 160 mg per 100 mL of blood or higher:</strong> $2,000 fine.</li>
                    </ul>
                    <p className={styles.contentH3Break}>A blood alcohol concentration of 120 mg per 100 mL of blood or higher is also an aggravating factor, meaning it is a circumstance the court must consider when determining an appropriate sentence.</p>

                    <h3>Second and Subsequent Offences</h3>
                    <p>The mandatory minimum penalties increase for repeat offenders:</p>
                    <ul className={styles.contentList}>
                        <li><strong>Second offence:</strong> 30 days in jail.</li>
                        <li><strong>Third or subsequent offence:</strong> 120 days in jail.</li>
                    </ul>
                    <p className={styles.contentH3Break}>Previous convictions for certain impaired driving and refusal to provide a sample offences may count when determining whether you are a repeat offender.</p>

                    <h3>Maximum Penalties</h3>
                    <p>The maximum prison sentence for driving over .08 depends on how the Crown proceeds:</p>
                    <ul className={`${styles.contentList} ${styles.contentH3Break}`}>
                        <li><strong>Summary conviction:</strong> Up to two years less a day in prison.</li>
                        <li><strong>Indictment:</strong> Up to 10 years in prison.</li>
                    </ul>

                    <h3>Driving Prohibitions</h3>
                    <p>In addition to fines or imprisonment, a driving over .08 conviction generally carries a mandatory driving prohibition.</p>
                    <p>The applicable driving prohibition periods are:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li><strong>First offence:</strong> A minimum of one year.</li>
                        <li><strong>Second offence:</strong> Two to five years.</li>
                        <li><strong>Third or subsequent offence:</strong> A minimum of three years.</li>
                    </ul>
                    <p className={styles.contentBreak}><strong>Concerned about losing your licence or facing criminal penalties?</strong> Call <a href="tel:6473722661">(647) 372-2661</a> to discuss the potential consequences of your charge and your legal options with a criminal lawyer.</p>

                    <h2>How Do Police Investigate Driving Over .08?</h2>
                    <p className={styles.contentBreak}>Under Canada&apos;s mandatory alcohol screening laws, police can require a lawfully stopped driver to provide a preliminary breath sample without reasonable suspicion that the driver has consumed alcohol.</p>
                    <p className={styles.contentBreak}>Where police have reasonable grounds to believe that a driver has committed an impaired driving offence, they may demand further breath testing. A preliminary roadside screening test is not required in every investigation, as police may establish reasonable grounds through other means.</p>
                    <p className={styles.contentBreak}>The circumstances of the traffic stop, breath sample demands and collection of evidence may be relevant when assessing a driving over .08 charge.</p>

                    <h2>Potential Defences Against Driving Over .08 Charges</h2>
                    <p>Depending on the circumstances of your case, several defence arguments may be available to challenge a driving over .08 charge:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li><strong>Proof of Operation:</strong> The defence may challenge whether the Crown has established that you were operating the vehicle in question.</li>
                        <li><strong>Blood Alcohol Concentration:</strong> The defence may challenge whether the evidence establishes that your blood alcohol concentration reached or exceeded the legal threshold within two hours of driving.</li>
                        <li><strong>Timing of Samples:</strong> The timing of breath or blood samples may be relevant when assessing the evidence against you.</li>
                        <li><strong>Alcohol Consumed After Driving:</strong> Under certain circumstances, consuming alcohol after you stopped driving may provide a statutory exception to the offence.</li>
                    </ul>

                    <h3>Alcohol Consumption After Driving</h3>
                    <p><a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-320.14.html">Section 320.14(5) of the <em>Criminal Code</em></a> establishes an exception to the driving over .08 offence when all of the following conditions are met:</p>
                    <ul className={`${styles.contentList} ${styles.contentBreak}`}>
                        <li>You consumed alcohol after you stopped operating the vehicle.</li>
                        <li>After you stopped operating the vehicle, you had no reasonable expectation that you would be required to provide a breath or blood sample.</li>
                        <li>Your alcohol consumption is consistent with your legally determined blood alcohol concentration and with having a blood alcohol concentration below 80 mg per 100 mL of blood while operating the vehicle.</li>
                    </ul>
                    <p className={styles.contentBreak}>Consuming alcohol after driving does not automatically establish a defence. All three conditions must be satisfied for the exception to apply.</p>
                    <p className={styles.contentBreak}><strong>Questioning the evidence supporting your over .08 charge?</strong> Call <a href="tel:6473722661">(647) 372-2661</a> to discuss whether the circumstances of your case may support a defence.</p>
                    <p className={styles.contentBreak}>The circumstances of each case determine which defence arguments may be available. Speaking with a criminal defence lawyer can help you understand the allegations and your legal options.</p>

                    <h2>Facing Driving Over .08 Charges? Understand Your Legal Options</h2>
                    <p className={styles.contentBreak}>Being charged with driving over .08 can leave you concerned about losing your licence, facing criminal penalties, and what happens next. A criminal defence lawyer can review the evidence against you, explain the legal process, and help you develop a defence strategy based on the circumstances of your case.</p>

                    <h3>Speak With a Toronto Criminal Defence Lawyer</h3>
                    <p className={styles.contentBreak}>If you are facing driving over .08 charges in Toronto, Nicholas Robinson Criminal Lawyer can help you understand your legal options. Call <a href="tel:6473722661">(647) 372-2661</a> to request a free consultation and discuss your case with a criminal defence lawyer.</p>
                    <p><em>Disclaimer: This page provides general legal information only and does not constitute legal advice. Every case is different. Speak with a qualified criminal defence lawyer about your specific circumstances.</em></p>
                </article>
                <aside className={styles.form}>
                    <LeadForm />
                </aside>
            </div>
        </main>
    );
}
