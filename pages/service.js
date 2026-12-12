import Head from "next/head";
import Link from "next/link";
import React from "react";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";
import { areas, registrationGroups, services } from "../src/data/services";

const SITE = "https://www.merrycare.com.au";

const Service = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "NDIS services from Merry Care Services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      url: `${SITE}/services/${s.slug}`,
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
      <PageBanner title={"Our NDIS Services"} pageName="Services" />
      <section className="section-gap-top-less">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center pt-60">
              <p style={{ fontSize: 18 }}>
                Merry Care Services is a registered NDIS provider based in Glen Waverley. We support
                children, teenagers and adults with disability across Monash and Melbourne&apos;s south
                east, at home and in the community. Choose a service below to learn more.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="services-area section-gap-top-less bg-color-grey">
        <div className="container">
          <div className="row justify-content-center service-loop">
            {services.map((s) => (
              <div key={s.slug} className="col-lg-4 col-md-6 col-sm-8">
                <div className="mt-30 mb-30" style={{ background: "#fff", borderRadius: 8, overflow: "hidden", height: "100%" }}>
                  <Link href={`/services/${s.slug}`}>
                    <a>
                      <img
                        src={s.image}
                        alt={s.imageAlt}
                        width="400"
                        height="400"
                        loading="lazy"
                        style={{ width: "100%", height: "auto" }}
                      />
                    </a>
                  </Link>
                  <div className="p-4">
                    <h2 className="mb-10" style={{ fontSize: 22 }}>
                      <Link href={`/services/${s.slug}`}><a>{s.name}</a></Link>
                    </h2>
                    <p className="mb-15">{s.short}</p>
                    <Link href={`/services/${s.slug}`}>
                      <a>Learn more <i className="far fa-angle-right" /></a>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-6 mb-40">
              <h2 className="mb-20" style={{ fontSize: 28 }}>Registered with the NDIS Commission</h2>
              <p className="mb-20">
                We are approved by the NDIS Quality and Safeguards Commission for these supports:
              </p>
              <ul style={{ listStyle: "disc", paddingLeft: 22 }}>
                {registrationGroups.map((g) => (
                  <li key={g} className="mb-5">{g}</li>
                ))}
              </ul>
              <p className="mt-20">
                You can check our registration on the{" "}
                <a
                  href="https://www.ndiscommission.gov.au/provider-registration/merry-care-services-pty-ltd"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  NDIS Commission provider register
                </a>.
              </p>
            </div>
            <div className="col-lg-5 mb-40">
              <h2 className="mb-20" style={{ fontSize: 28 }}>Where we work</h2>
              <p className="mb-20">
                We support participants in {areas.slice(0, -1).join(", ")} and {areas[areas.length - 1]}.
              </p>
              <p className="mb-30">
                <Link href="/areas-we-serve"><a>See all the areas we serve</a></Link>
              </p>
              <h2 className="mb-20" style={{ fontSize: 28 }}>Get started</h2>
              <p className="mb-20">
                Call <a href="tel:+61430383697">0430 383 697</a> (Monday to Saturday, 8am to 7pm) or send
                us a referral and we will get back to you.
              </p>
              <Link href="/referral">
                <a className="template-btn template-btn-primary">Make a referral</a>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};
export default Service;
