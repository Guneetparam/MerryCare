import Link from "next/link";
import React from "react";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";
import { services } from "../src/data/services";

const AREAS = [
  {
    name: "Glen Waverley",
    text: "Our home base. We support participants at home, at The Glen and Kingsway shops, at the Monash Aquatic and Recreation Centre, and in local parks including Jells Park.",
  },
  {
    name: "Mount Waverley",
    text: "In-home support, personal care and community outings around Mount Waverley village, local libraries and parks.",
  },
  {
    name: "Wheelers Hill",
    text: "Personal care, life skills and group outings, including nature walks at nearby Jells Park.",
  },
  {
    name: "Mulgrave",
    text: "Daily living support, household tasks and transport to work, study, appointments and activities.",
  },
  {
    name: "Notting Hill and Clayton",
    text: "Support for participants near Monash University and Monash Medical Centre, including travel to study and appointments.",
  },
  {
    name: "Oakleigh and Ashwood",
    text: "In-home support and community participation, including trips to local shops, cafes and community groups.",
  },
  {
    name: "Burwood East and Vermont South",
    text: "Personal care, shared living support and community access for participants on the northern side of Monash.",
  },
];

const AreasWeServe = () => {
  return (
    <Layouts footer="default">
      <PageBanner title={"Areas We Serve"} pageName="Areas we serve" />
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <p className="mb-40" style={{ fontSize: 18 }}>
                Merry Care Services is a registered NDIS provider based in Glen Waverley, Victoria. Our
                team knows the local area, the services and the
                community. We mainly support participants across the City of Monash and nearby suburbs in
                Melbourne&apos;s south east. If your suburb is not listed, please call us. We may still be
                able to help.
              </p>

              {AREAS.map((a) => (
                <div key={a.name} className="mb-30">
                  <h2 className="mb-10" style={{ fontSize: 24 }}>NDIS support in {a.name}</h2>
                  <p>{a.text}</p>
                </div>
              ))}

              <h2 className="mt-20 mb-20" style={{ fontSize: 24 }}>Services available in these areas</h2>
              <ul className="mb-40" style={{ listStyle: "disc", paddingLeft: 22 }}>
                {services.map((s) => (
                  <li key={s.slug} className="mb-10">
                    <Link href={`/services/${s.slug}`}><a>{s.name}</a></Link>
                  </li>
                ))}
                <li className="mb-10">
                  <Link href="/service-two"><a>Breaking Barriers group programs</a></Link>
                </li>
              </ul>

              <div className="p-4" style={{ background: "#f5f6fa", borderRadius: 8 }}>
                <h2 className="mb-15" style={{ fontSize: 24 }}>Check if we can support you</h2>
                <p className="mb-20">
                  Call <a href="tel:+61430383697">0430 383 697</a>, Monday to Saturday, 8am to 7pm, or send
                  a referral online.
                </p>
                <Link href="/referral">
                  <a className="template-btn template-btn-primary">Make a referral</a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};

export default AreasWeServe;
