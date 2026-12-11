import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";

const SERVICE_ID = 'service_tjss1xi';
const TEMPLATE_ID = 'template_yobu3tq';
const PUBLIC_KEY = 'ZyAxqRwRquhWQC8JU';

const BRAND = "#2e279d";

const Section = ({ num, title, children }) => (
  <div className="mb-50" style={{ background: "#f8f9fe", borderRadius: "12px", padding: "30px 25px 10px" }}>
    <h3 className="mb-25" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <span style={{ background: BRAND, color: "#fff", borderRadius: "50%", width: "36px", height: "36px", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>{num}</span>
      {title}
    </h3>
    <div className="row">{children}</div>
  </div>
);

const Text = ({ reg, name, label, type = "text", half = true, placeholder = "" }) => (
  <div className={half ? "col-md-6" : "col-12"}>
    <div className="input-field">
      <label htmlFor={name}>{label}</label>
      <input type={type} id={name} placeholder={placeholder} {...reg(name)} />
    </div>
  </div>
);

const Area = ({ reg, name, label }) => (
  <div className="col-12">
    <div className="input-field">
      <label htmlFor={name}>{label}</label>
      <textarea id={name} rows={3} style={{ height: "auto", minHeight: "90px" }} {...reg(name)} />
    </div>
  </div>
);

// Tick boxes / options shown as tappable cards that highlight when selected
const Choice = ({ reg, watch, name, label, options, multi = false, other = false }) => {
  const val = watch(name);
  const isOn = (o) => (multi ? Array.isArray(val) && val.includes(o) : val === o);
  const showOther = other && isOn("Other");
  return (
    <div className="col-12">
      <div className="input-field">
        <label>{label}</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {options.map((o) => (
            <label
              key={o}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px", margin: 0, cursor: "pointer", fontWeight: 500,
                padding: "10px 16px", borderRadius: "30px", border: "2px solid " + (isOn(o) ? BRAND : "#dcdcec"),
                background: isOn(o) ? BRAND : "#fff", color: isOn(o) ? "#fff" : "inherit", transition: "all .15s",
              }}
            >
              <input type={multi ? "checkbox" : "radio"} value={o} style={{ width: "18px", height: "18px", margin: 0, accentColor: "#fff" }} {...reg(name)} />
              {o}
            </label>
          ))}
        </div>
        {showOther && <input type="text" placeholder="Please describe" style={{ marginTop: "12px" }} {...reg(name + "Other")} />}
      </div>
    </div>
  );
};

const LABELS = {
  referrerName: "Referrer name", referrerRole: "Organisation / relationship to participant",
  referrerPhone: "Referrer phone", referrerEmail: "Referrer email",
  participantName: "Participant full name", dob: "Date of birth", participantContact: "Participant phone / email",
  suburb: "Suburb", ndisNumber: "NDIS number", planManagement: "Plan managed by",
  services: "Services needed", servicesOther: "Services needed (other)", urgent: "Urgent", notes: "Notes (goals, health, risks)",
};

const Referral = () => {
  const [status, setStatus] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const loadedAt = React.useRef(Date.now());
  const { register, handleSubmit, watch } = useForm();
  const p = { reg: register, watch };
  const all = watch();
  const hasContact = [all.referrerPhone, all.referrerEmail, all.participantContact].some((v) => v && String(v).trim());

  const onSubmit = (data) => {
    if (!hasContact) {
      setStatus("contact");
      return;
    }
    // Spam protection: bots fill the hidden "website" field or submit instantly
    if (data.website || Date.now() - loadedAt.current < 3000) {
      setStatus("sent");
      return;
    }
    const lines = Object.keys(LABELS)
      .map((k) => {
        const v = Array.isArray(data[k]) ? data[k].join(", ") : data[k];
        return v && String(v).trim() ? LABELS[k] + ": " + v : null;
      })
      .filter(Boolean);
    const who = data.participantName || data.referrerName || "Not given";
    const params = {
      name: "NEW REFERRAL – " + who + (data.urgent === "Yes" ? " (URGENT)" : ""),
      email: data.referrerEmail || "",
      greet: data.referrerName && data.referrerName.trim() ? " " + data.referrerName.trim() : "",
      phone: data.referrerPhone || data.participantContact || "",
      time: "",
      message: "NEW PARTICIPANT REFERRAL (website form)\n\n" + lines.join("\n"),
      consent: "Yes",
    };
    setSending(true);
    emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY).then(
      () => {
        setSending(false);
        setStatus("sent");
        window.scrollTo(0, 0);
      },
      () => {
        setSending(false);
        setStatus("error");
      }
    );
  };

  return (
    <Layouts footer="default">
      <PageBanner title={"Participant Referral"} />
      <section className="section-gap">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {status === "sent" ? (
                <div className="text-center" style={{ padding: "60px 0" }}>
                  <div style={{ fontSize: "60px", color: BRAND }}>✓</div>
                  <h2 className="mb-20">Thank you, we have received your referral.</h2>
                  <p>
                    Our team will contact you within 1 to 2 business days. To share documents such as the NDIS plan,
                    email them to <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a>. For urgent
                    referrals, call <a href="tel:+61430383697">0430 383 697</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                  <div className="mb-40 text-center">
                    <h2 className="mb-15">Make a Referral</h2>
                    <p>
                      Takes about 2 minutes. Participants, families and professionals are all welcome. Prefer to talk?
                      Call <a href="tel:+61430383697">0430 383 697</a>.
                    </p>
                  </div>

                  <div style={{ position: "absolute", left: "-10000px" }} aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input type="text" id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>

                  <Section num={1} title="Your details">
                    <Text reg={register} name="referrerName" label="Your name" />
                    <Text reg={register} name="referrerRole" label="Organisation / relationship to participant" placeholder="e.g. Self, parent, support coordinator" />
                    <Text reg={register} name="referrerPhone" label="Phone" type="tel" />
                    <Text reg={register} name="referrerEmail" label="Email" type="email" />
                  </Section>

                  <Section num={2} title="Participant">
                    <Text reg={register} name="participantName" label="Full name" />
                    <Text reg={register} name="dob" label="Date of birth" type="date" />
                    <Text reg={register} name="participantContact" label="Phone / email (if different from yours)" />
                    <Text reg={register} name="suburb" label="Suburb" />
                    <Text reg={register} name="ndisNumber" label="NDIS number" />
                    <Choice {...p} name="planManagement" label="Plan managed by" options={["Plan manager", "Self", "NDIA", "Not sure"]} />
                  </Section>

                  <Section num={3} title="Support needed">
                    <Choice
                      {...p}
                      name="services"
                      label="Services needed (tick all that apply)"
                      multi
                      other
                      options={[
                        "Daily personal activities",
                        "SIL / Live-in support",
                        "Community access",
                        "Respite",
                        "Capacity building",
                        "Support coordination",
                        "Transport",
                        "Other",
                      ]}
                    />
                    <Choice {...p} name="urgent" label="Is this urgent?" options={["Yes", "No"]} />
                    <Area reg={register} name="notes" label="Brief notes: goals, health or risks we should know" />
                  </Section>

                  <p className="mb-20 text-center" style={{ fontSize: "14px" }}>
                    We handle all information under our <Link href="/privacy"><a>Privacy Policy</a></Link>.
                  </p>
                  {status === "contact" && !hasContact && (
                    <p className="mb-20 text-center" style={{ color: "#c0392b", fontWeight: 600 }}>
                      Please enter a phone number or email address so we can contact you.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="mb-20 text-center" style={{ color: "#c0392b", fontWeight: 600 }}>
                      Sorry, the form could not be sent. Please try again, or call us on 0430 383 697.
                    </p>
                  )}
                  <div className="text-center">
                    <button className="template-btn" type="submit" disabled={sending}>
                      {sending ? "Sending..." : "Submit Referral"} <i className="far fa-plus" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layouts>
  );
};

export default Referral;
