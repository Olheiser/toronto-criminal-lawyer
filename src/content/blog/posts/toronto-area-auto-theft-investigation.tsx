import React from "react";
import Link from "next/link";
import styles from "@/styles/Subpage.module.css";

export default function PostBody() {
    return (
        <>
            <p className={styles.contentBreak}>Four people have been arrested following a Peel Regional Police investigation into an alleged organized auto theft network operating in the Toronto area. The five-month investigation, known as Project Vacancy, resulted in 158 criminal charges and the recovery of 40 stolen vehicles valued at more than $1.7 million.</p>

            <h2>Toronto-Area Auto Theft Investigation</h2>
            <p><a href="https://www.thestar.com/news/gta/four-charged-in-toronto-area-auto-theft-probe-more-than-half-the-vehicles-recovered-had-u-s-plates/article_ad73f4a2-597c-4071-bfda-eca82faf7f3f.html">According to the Toronto Star</a>, the alleged network primarily targeted high-end vehicles parked outside hotels and in residential driveways. Police reported that more than half of the recovered vehicles had U.S. licence plates.</p>
            <p>A 22-year-old Mississauga man faces 53 counts of motor vehicle theft, 27 counts of disguise with intent, and several other charges, including <Link href="/practice-areas/property-crimes/robbery">robbery</Link>. Three other Mississauga men also face multiple criminal charges, including motor vehicle theft.</p>
            <p className={styles.contentBreak}>As of December 16, 2026, all four accused had been released on bail with conditions. The investigation remains ongoing, and police anticipate laying additional charges.</p>

            <h2>Motor Vehicle Theft Charges in Canada</h2>
            <p>Motor vehicle theft is a criminal offence under <a href="https://laws-lois.justice.gc.ca/eng/acts/c-46/section-333.1.html">section 333.1 of the Criminal Code</a>. It is generally a hybrid offence, meaning the Crown can prosecute it by summary conviction or indictment. When prosecuted by indictment, motor vehicle theft carries a maximum prison sentence of 10 years, with a minimum sentence of six months for a third or subsequent offence.</p>
            <p className={styles.contentBreak}>Motor vehicle theft involving violence or committed for the benefit of, at the direction of, or in association with a criminal organization carries a maximum prison sentence of 14 years.</p>

            <h2>Facing Auto Theft Charges in Toronto?</h2>
            <p>If you have been charged with motor vehicle theft or other <Link href="/practice-areas/property-crimes/theft">auto theft-related offences</Link>, a criminal defence lawyer can help you understand your charges and available legal options.</p>
            <p>Contact <strong>Nicholas Robinson Criminal Lawyer</strong> at <a href="tel:6473722661">(647) 372-2661</a> to discuss your circumstances.</p>
            <p><em>This article provides general legal information and does not constitute legal advice.</em></p>
        </>
    );
}
