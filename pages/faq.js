import Head from "next/head";
import Link from "next/link";
import React from "react";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";

const FAQS = [
  {
    q: "Is Merry Care Services a registered NDIS provider?",
    a: "Yes. Merry Care Services Pty Ltd is registered with the NDIS Quality and Safeguards Commission. You can check our registration on the NDIS Commission provider register.",
  },
  {
    q: "Which areas do you cover?",
    a: "We are based in Glen Waverley and support participants across the City of Monash and nearby suburbs, including Mount Waverley, Wheelers Hill, Mulgrave, Notting Hill, Clayton, Oakleigh, Ashwood, Burwood East and Vermont South.",
  },
  {
    q: "What services do you provide?",
    a: "Personal care, Supported Independent Living and shared living support, community participation and group programs, life skills development, transport assistance and household tasks. We are also registered for support coordination, community nursing care and early childhood supports.",
  },
  {
    q: "Can you support me if my plan is self-managed or plan-managed?",
    a: "Yes. As a registered provider we can support participants whose plans are NDIA-managed, plan-managed or self-managed.",
  },
  {
    q: "How much do your services cost?",
    a: "Our prices follow the NDIS Pricing Arrangements and Price Limits. We will explain the costs for your support before you sign a service agreement, and there are no hidden fees.",
  },
  {
    q: "How do I start with Merry Care Services?",
    a: "Call us on 0430 383 697 or send a referral through our website. We will talk with you about your goals, put together a service agreement and introduce your support workers.",
  },
  {
    q: "Can a support coordinator or plan manager make the referral?",
    a: "Yes. Families, carers, support coordinators, plan managers and participants themselves can all make a referral.",
  },
  {
    q: "What are your hours?",
    a: "Our office is open Monday to Saturday, 8am to 7pm. Support shifts can be arranged outside these hours, including early mornings, evenings and overnight where funded.",
  },
  {
    q: "Can I choose my support workers?",
    a: "Yes. We match you with workers based on your needs, interests, language and preferences, and you can ask for a change at any time.",
  },
  {
    q: "Are your support workers screened?",
    a: "Yes. Our workers hold an NDIS Worker Screening clearance and complete the NDIS Worker Orientation Module, along with training for the supports they provide.",
  },
  {
    q: "How do I make a complaint or give feedback?",
    a: "Tell your support worker, call us or email us. We take every complaint seriously and will respond quickly. You can also contact the NDIS Quality and Safeguards Commission on 1800 035 544.",
  },
];

const Faq = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <Layouts footer="default">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>
      <PageBanner title={"Frequently Asked Questions"} pageName="FAQ" />
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {FAQS.map((f) => (
                <div key={f.q} className="mb-40">
                  <h2 className="mb-10" style={{ fontSize: 22 }}>{f.q}</h2>
                  <p>{f.a}</p>
                </div>
              ))}
              <div className="p-4" style={{ background: "#f5f6fa", borderRadius: 8 }}>
                <h2 className="mb-15" style={{ fontSize: 22 }}>Still have a question?</h2>
                <p className="mb-20">
                  Call <a href="tel:+61430383697">0430 383 697</a> or{" "}
                  <Link href="/contact"><a>send us a message</a></Link>. You can also browse{" "}
                  <Link href="/service"><a>our services</a></Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};

export default Faq;
