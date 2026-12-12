import Head from "next/head";
import { useRouter } from "next/router";
import { Fragment } from "react";
import "../styles/globals.css";
import { services } from "../src/data/services";

const SITE = "https://www.merrycare.com.au";
const NAME = "Merry Care Services";

const PAGES = {
  "/": {
    title: "NDIS Disability Support in Glen Waverley | Merry Care Services",
    description:
      "Registered NDIS provider in Glen Waverley, VIC. Personal care, community access, group programs, respite and in-home support across Monash and Melbourne's south east.",
  },
  "/about": {
    title: "About Us | Merry Care Services, Glen Waverley NDIS Provider",
    description:
      "Meet Merry Care Services, a registered NDIS provider in Glen Waverley offering person-centred disability support that builds skills and independence.",
  },
  "/service": {
    title: "NDIS Support Services | Merry Care Services Glen Waverley",
    description:
      "Individual support, personal care, respite, community access and group activities for NDIS participants in Glen Waverley and the Monash area.",
  },
  "/service-two": {
    title: "Breaking Barriers Programs for NDIS Participants | Merry Care",
    description:
      "Group programs in Glen Waverley: nature outings, cooking classes, art and craft, music, volunteering and social excursions for people with disability.",
  },
  "/blog-standard": {
    title: "News and Programs | Merry Care Services",
    description:
      "Updates, programs and stories from Merry Care Services, a registered NDIS disability support provider in Glen Waverley, Victoria.",
  },
  "/blog-details": {
    title: "Breaking Barriers Program | Merry Care Services",
    description:
      "How the Merry Care Breaking Barriers program helps NDIS participants build skills, confidence and community connections in Glen Waverley.",
  },
  "/contact": {
    title: "Contact Merry Care Services | NDIS Provider Glen Waverley",
    description:
      "Call 0430 383 697 or send an enquiry to Merry Care Services, a registered NDIS provider in Glen Waverley, VIC. Open Monday to Saturday, 8am to 7pm.",
  },
  "/referral": {
    title: "Make an NDIS Referral | Merry Care Services",
    description:
      "Refer a participant to Merry Care Services in a few minutes. Families, support coordinators and plan managers welcome.",
  },
  "/areas-we-serve": {
    title: "Areas We Serve | NDIS Provider Glen Waverley & Monash",
    description:
      "NDIS disability support in Glen Waverley, Mount Waverley, Wheelers Hill, Mulgrave, Clayton, Oakleigh and nearby suburbs in Melbourne's south east.",
  },
  "/faq": {
    title: "NDIS Questions Answered | FAQ | Merry Care Services",
    description:
      "Answers about our NDIS services, areas, costs, referrals, hours and support workers. Registered NDIS provider in Glen Waverley, VIC.",
  },
  "/privacy": {
    title: "Privacy Policy | Merry Care Services",
    description:
      "How Merry Care Services collects, uses and protects personal information.",
  },
};

services.forEach((s) => {
  PAGES["/services/" + s.slug] = { title: s.title, description: s.description };
});

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": SITE + "/#business",
  name: NAME,
  legalName: "Merry Care Services Pty Ltd",
  url: SITE + "/",
  logo: SITE + "/assets/img/logo.png",
  image: SITE + "/assets/img/logo.png",
  description:
    "Registered NDIS disability support provider in Glen Waverley, Victoria.",
  telephone: "+61 430 383 697",
  email: "sukhan@merrycare.com.au",
  taxID: "98 643 229 743",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Glen Waverley",
    addressRegion: "VIC",
    addressCountry: "AU",
  },
  areaServed: [
    "Glen Waverley",
    "Mount Waverley",
    "Wheelers Hill",
    "Mulgrave",
    "Clayton",
    "Oakleigh",
    "Burwood East",
    "Vermont South",
  ].map((n) => ({ "@type": "Place", name: n + ", VIC" })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://www.ndiscommission.gov.au/provider-registration/merry-care-services-pty-ltd",
    "https://carevo.com.au/providers/ndis/vic/glen-waverley/merry-care-services-pty-ltd",
  ],
};

function MyApp({ Component, pageProps }) {
  const { asPath } = useRouter();
  const pathname = asPath.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  const page = PAGES[pathname] || PAGES["/"];
  const url = SITE + (pathname === "/" ? "/" : pathname);

  return (
    <Fragment>
      <Head>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={NAME} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={SITE + "/assets/img/logo.png"} />
        <meta property="og:locale" content="en_AU" />
        <link rel="icon" href="/assets/img/favicon.ico" />
        {pathname === "/" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )}
      </Head>
      <Component {...pageProps} />
    </Fragment>
  );
}

export default MyApp;
