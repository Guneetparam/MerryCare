import React from "react";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";

const Section = ({ title, children }) => (
  <div className="mb-40">
    <h3 className="mb-20">{title}</h3>
    {children}
  </div>
);

const Privacy = () => {
  return (
    <Layouts footer="default">
      <PageBanner title={"Privacy Policy"} />
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <p className="mb-40">
                <strong>Merry Care Services</strong> (ABN 98 643 229 743) · Last updated: 8 December 2026
              </p>
              <p className="mb-40">
                Merry Care Services (“we”, “us”) provides disability support services in Victoria. We respect
                your privacy and handle personal information in line with the <em>Privacy Act 1988</em> (Cth)
                and the Australian Privacy Principles, the <em>Health Records Act 2001</em> (Vic), and the NDIS
                Practice Standards.
              </p>

              <Section title="What we collect">
                <ul>
                  <li><strong>Contact details:</strong> your name, email, phone number and the best time to contact you.</li>
                  <li><strong>Information about support needs:</strong> this may include health, disability or NDIS plan details. This is “sensitive information”, and we only collect it with your consent or where the law allows.</li>
                  <li><strong>Details of people who act for you:</strong> for example a family member, guardian, plan manager or support coordinator.</li>
                  <li><strong>Website information:</strong> basic, anonymous visit statistics. We do not use advertising cookies or tracking.</li>
                </ul>
              </Section>

              <Section title="How we collect it">
                <p>
                  We collect information directly from you or your representative: through our website contact
                  form, by phone, by email or in person. With your consent, we may also receive it from the NDIA,
                  your plan manager, your support coordinator or your health professionals.
                </p>
              </Section>

              <Section title="Why we use it">
                <ul>
                  <li>To respond to your enquiry and talk with you about our services.</li>
                  <li>To plan, deliver and review your supports safely.</li>
                  <li>To manage service agreements, invoicing and NDIS claims.</li>
                  <li>To meet our legal, insurance and NDIS reporting obligations.</li>
                </ul>
                <p>We do not sell your information, and we do not use it for marketing without your consent.</p>
              </Section>

              <Section title="Who we share it with">
                <p>We share only what is needed, and only:</p>
                <ul>
                  <li>with your consent, for example with your plan manager, support coordinator or health providers;</li>
                  <li>with the NDIA or the NDIS Quality and Safeguards Commission where required; or</li>
                  <li>where required or authorised by law, or to prevent a serious threat to someone’s life, health or safety.</li>
                </ul>
              </Section>

              <Section title="Storage outside Australia">
                <p>
                  Messages sent through our website form are delivered by EmailJS (USA) to our email system
                  (Google). This means your enquiry may be stored on servers outside Australia. If you prefer,
                  you can contact us by phone instead.
                </p>
              </Section>

              <Section title="Keeping your information safe">
                <p>
                  We keep information in password-protected systems and limit access to staff who need it. We
                  keep participant records for at least 7 years after supports end, as required, and then destroy
                  them securely. If a data breach is likely to cause serious harm, we will notify you and the
                  Office of the Australian Information Commissioner (OAIC).
                </p>
              </Section>

              <Section title="Access, correction and anonymity">
                <p>
                  You can ask to see or correct the information we hold about you. We will respond within 30
                  days. You can make a general enquiry without giving your name, but we will need your details
                  to provide services.
                </p>
              </Section>

              <Section title="Complaints">
                <p>Please contact us first, and we will respond within 30 days. If you are not satisfied, you can contact:</p>
                <ul>
                  <li><strong>OAIC:</strong> <a href="https://www.oaic.gov.au">oaic.gov.au</a>, 1300 363 992</li>
                  <li><strong>NDIS Quality and Safeguards Commission:</strong> <a href="https://www.ndiscommission.gov.au">ndiscommission.gov.au</a>, 1800 035 544</li>
                  <li><strong>Health Complaints Commissioner (Vic):</strong> <a href="https://hcc.vic.gov.au">hcc.vic.gov.au</a>, 1300 582 113</li>
                </ul>
              </Section>

              <Section title="Contact us">
                <p>
                  Merry Care Services, Glen Waverley VIC
                  <br />
                  Email: <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a>
                  <br />
                  Phone: <a href="tel:+61430383697">0430 383 697</a> or <a href="tel:+61433393697">0433 393 697</a>
                </p>
              </Section>
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};

export default Privacy;
