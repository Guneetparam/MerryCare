import Link from "next/link";
import React from "react";

const FooterDefault = ({ noNewsletters }) => {
  return (
    <footer
      className={`template-footer template-footer-white ${
        noNewsletters ? "" : "have-cta-boxes-two"
      }`}
    >
      <div className="footer-inner bg-color-primary">
        <div className="container">
          <div className="footer-widgets">
            <div className="row">
              <div className="col-lg-6 col-md-8">
                <div className="widget text-widget">
                  <div className="footer-logo">
                    <img
                      src="/assets/img/logo-transparent.png"
                      alt="Merry Care"
                      width="125"
                      height="125"
                    />
                  </div>
                  <p>
                    Our focus is to empower people with disability through
                    quality care.
                  </p>
                  <ul className="contact-list">
                    <li>
                      <a href="https://www.google.com/maps/place/Glen+Waverley+VIC">
                        <i className="far fa-map-marker-alt" />
                        Glen Waverley, Victoria
                      </a>
                    </li>
                    <li>
                      <a href="mailto:sukhan@merrycare.com.au">
                        <i className="far fa-envelope" />
                        sukhan@merrycare.com.au
                      </a>
                    </li>
                    <li>
                      <a href="tel:+61430383697">
                        <i className="far fa-phone" />
                        0430 383 697
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="row justify-content-center">
                  <div className="col-xl-12 col-sm-6">
                    <div className="d-flex justify-content-lg-center">
                      <div className="widget nav-widget">
                        <h4 className="widget-title">Popular Links</h4>
                        <ul className="nav-links">
                          <li>
                            <Link href="/service">NDIS Services</Link>
                          </li>
                          <li>
                            <Link href="/services/personal-care">Personal Care</Link>
                          </li>
                          <li>
                            <Link href="/services/supported-independent-living">Supported Independent Living</Link>
                          </li>
                          <li>
                            <Link href="/services/community-participation">Community Participation</Link>
                          </li>
                          <li>
                            <Link href="/service-two">Programs</Link>
                          </li>
                          <li>
                            <Link href="/areas-we-serve">Areas We Serve</Link>
                          </li>
                          <li>
                            <Link href="/faq">FAQ</Link>
                          </li>
                          <li>
                            <Link href="/about">About us</Link>
                          </li>
                          <li>
                            <Link href="/contact">Contact us</Link>
                          </li>
                          <li>
                            <Link href="/">Home</Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-10">
                <div className="widget newsletters-widget">
                  <h4 className="widget-title">Newsletters</h4>
                  <p>
                    Please enter your email below <br /> to get our newsletters
                  </p>
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    action="#"
                    className="newsletters-form"
                  >
                    <input type="email" placeholder="Email Address" />
                    <button type="submit">
                      <i className="far fa-arrow-right" />
                    </button>
                  </form>
                  <div className="opening-notice mt-30">
                    <h6>
                      <i className="far fa-clock" /> Opening Hours
                    </h6>
                    <p>Mon - Sat, 08:00 am - 07:00 pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="copyright-area">
            <p>
              © 2026 Merry Care Services. All Rights Reserved ·{" "}
              <Link href="/privacy">
                <a>Privacy Policy</a>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default FooterDefault;
