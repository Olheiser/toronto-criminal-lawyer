import React from "react";
import Link from "next/link";
import styles from "@/styles/Subpage.module.css";

export default function PostBody() {
    return (
        <>
            <p className={styles.contentBreak}>Three trading card stores in the Greater Toronto Area have been targeted in similar break-ins involving vehicles being driven through their storefronts. The incidents have left business owners dealing with significant property damage, financial losses and concerns about their safety.</p>

            <h2>Trading Card Stores Targeted in Markham and Ajax</h2>
            <p><a href="https://www.thestar.com/news/gta/markham-game-store-owners-grappling-with-brazen-break-ins/article_0366d9b6-7b37-43d0-aa53-a92ec29cc15d.html">According to the Toronto Star</a>, two Markham trading card stores, TheSix TCGs and KadoOne, were broken into in late November 2026.</p>
            <p>The owner of TheSix TCGs reported that hundreds of rare collectibles, including Pokémon cards, were stolen. He estimates that repairs will cost approximately $20,000, not including the value of the stolen merchandise.</p>
            <p>The owner of KadoOne also reported losing Pokémon and sports cards and expects the business to remain closed for at least a month.</p>
            <p className={styles.contentBreak}>Approximately one week later, on December 7, another trading card store, <a href="https://www.thestar.com/news/gta/another-toronto-area-trading-card-store-hit-by-a-vehicle-ramming-storefront-in-brazen-break-in/article_e6fdb157-6d40-4641-a2a2-b9b6ef476294.html">Rival Cards in Ajax, was targeted in a similar break-in</a>. Durham Regional Police are investigating the incident but have not disclosed whether any merchandise was stolen.</p>

            <h2>What Criminal Charges Could Arise From These Break-Ins?</h2>
            <p>Depending on the evidence gathered by police, individuals involved in incidents like these could face several criminal charges, including break and enter, <Link href="/practice-areas/property-crimes/theft">theft</Link>, and mischief.</p>
            <p>The value of the stolen merchandise is particularly relevant to a theft charge. <a href="https://laws-lois.justice.gc.ca/eng/acts/C-46/section-334.html">Section 334 of the <em>Criminal Code</em></a> distinguishes between theft over $5,000 and theft of property valued at $5,000 or less.</p>
            <p className={styles.contentBreak}>Theft over $5,000 carries a maximum prison sentence of 10 years when prosecuted by indictment.</p>

            <h2>Facing Theft or Property-Related Criminal Charges in Toronto?</h2>
            <p>If you are being investigated for or have been charged with a theft or <Link href="/practice-areas/property-crimes">property-related offence</Link>, speaking with a criminal defence lawyer can help you understand the allegations against you and your legal options.</p>
            <p>Contact Nicholas Robinson Criminal Lawyer to discuss your circumstances. Dial <a href="tel:6473722661">(647) 372-2661</a> now.</p>
        </>
    );
}
