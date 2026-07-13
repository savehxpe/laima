import Head from "next/head";
import Page from "../../the-laima-vault";
import { canonicalUrl } from "../../lib/site.mjs";

export default function LaimaVaultPage() {
    return (
        <>
            <Head>
                <title>The Laima Vault · Earnings & Rewards for Delivery Captains</title>
                <meta
                    name="description"
                    content="The Laima Vault is where Captains track earnings, access savings, and unlock rewards. Transparent pay, daily settlements, and financial tools for Basotho riders."
                />
                <meta
                    name="keywords"
                    content="Laima Vault, delivery earnings, captain pay, rider rewards, Lesotho gig economy, daily settlements, Basotho riders"
                />
                <meta property="og:title" content="The Laima Vault · Earnings & Rewards for Delivery Captains" />
                <meta
                    property="og:description"
                    content="Track earnings, access savings, and unlock rewards. Transparent pay for Basotho riders."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl("/the-laima-vault")} />
                <meta property="og:image" content="https://laima.ls/images/earnings-dashboard.webp" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="The Laima Vault" />
                <meta
                    name="twitter:description"
                    content="Track earnings, access savings, and unlock rewards. Transparent pay for Basotho riders."
                />
                <link rel="canonical" href={canonicalUrl("/the-laima-vault")} />
            </Head>
            <Page />
        </>
    );
}