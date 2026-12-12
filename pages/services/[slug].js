import Head from "next/head";
import Link from "next/link";
import React from "react";
import PageBanner from "../../src/components/PageBanner";
import Layouts from "../../src/layouts/Layouts";
import { getService, services } from "../../src/data/services";

const SITE = "https://www.merrycare.com.au";

export async function getStaticPaths() {
  return {
    paths: services.map((s) => ({ params: { slug: s.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

const ServicePage = ({ slug }) => {
  const s = getService(slug);
  const url = `${SITE}/services/${s.slug}`;
  const others = services.filter((o) => o.slug !== s.slug);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      provider: { "@id": SITE + "/#business" },
      areaServed: { "@type": "Place", name: "Glen Waverley and the City of Monash, VIC" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
        { "@type": "ListItem", position: 2, name: "Services", item: SITE + "/service" },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <Layouts footer="default">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>
      <PageBanner title={s.name} pageName={s.name} />
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-8">
              <p className="mb-30" style={{ fontSize: 18 }}>{s.intro}</p>
              <img
                src={s.image}
                alt={s.imageAlt}
                width="400"
                height="400"
                loading="lazy"
                className="mb-40"
                style={{ maxWidth: "100%", height: "auto", borderRadius: 8 }}
              />

              <h2 className="mb-20" style={{ fontSize: 28 }}>What we can help with</h2>
              <ul className="mb-40" style={{ listStyle: "disc", paddingLeft: 22 }}>
                {s.includes.map((i) => (
                  <li key={i} className="mb-10">{i}</li>
                ))}
              </ul>

              <h2 className="mb-20" style={{ fontSize: 28 }}>Who it is for</h2>
              <p className="mb-40">{s.who}</p>

              <h2 className="mb-20" style={{ fontSize: 28 }}>NDIS funding</h2>
              <p className="mb-40">{s.funding}</p>

              <h2 className="mb-20" style={{ fontSize: 28 }}>How to get started</h2>
              <ol className="mb-40" style={{ listStyle: "decimal", paddingLeft: 22 }}>
                <li className="mb-10">
                  Call us on <a href="tel:+61430383697">0430 383 697</a> or{" "}
                  <Link href="/referral"><a>send a referral</a></Link>. Families, support
                  coordinators and plan managers are all welcome.
                </li>
                <li className="mb-10">
                  We meet with you to talk about your goals, routines and the support you want.
                </li>
                <li className="mb-10">
                  We agree a service agreement and a schedule, and introduce your support workers.
                </li>
                <li className="mb-10">We check in regularly and adjust your support as your needs change.</li>
              </ol>

              <h2 className="mb-20" style={{ fontSize: 28 }}>Common questions</h2>
              {s.faqs.map((f) => (
                <div key={f.q} className="mb-30">
                  <h3 className="mb-10" style={{ fontSize: 20 }}>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
              <p className="mb-40">
                More answers on our <Link href="/faq"><a>FAQ page</a></Link>.
              </p>
            </div>

            <div className="col-lg-4">
              <div className="mb-40 p-4" style={{ background: "#f5f6fa", borderRadius: 8 }}>
                <h3 className="mb-15" style={{ fontSize: 22 }}>Talk to us</h3>
                <p className="mb-15">
                  Registered NDIS provider based in Glen Waverley. Open Monday to Saturday, 8am to 7pm.
                </p>
                <p className="mb-15">
                  <a href="tel:+61430383697"><strong>0430 383 697</strong></a>
                </p>
                <Link href="/referral">
                  <a className="template-btn template-btn-primary mb-10">Make a referral</a>
                </Link>
                <p className="mt-15">
                  <Link href="/contact"><a>Send an enquiry</a></Link>
                </p>
              </div>
              <div className="mb-40">
                <h3 className="mb-15" style={{ fontSize: 22 }}>Other services</h3>
                <ul>
                  {others.map((o) => (
                    <li key={o.slug} className="mb-10">
                      <Link href={`/services/${o.slug}`}><a>{o.name}</a></Link>
                    </li>
                  ))}
                  <li className="mb-10">
                    <Link href="/service-two"><a>Breaking Barriers group programs</a></Link>
                  </li>
                </ul>
              </div>
              <div className="mb-40">
                <h3 className="mb-15" style={{ fontSize: 22 }}>Areas we serve</h3>
                <p>
                  Glen Waverley and nearby suburbs across Monash and Melbourne&apos;s south east.{" "}
                  <Link href="/areas-we-serve"><a>See all areas</a></Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};

export default ServicePage;
