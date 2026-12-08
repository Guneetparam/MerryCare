import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import PageBanner from "../src/components/PageBanner";
import Layouts from "../src/layouts/Layouts";

const SERVICE_ID = 'service_0eg6e6w';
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
  referralDate: "Date of referral", referralSource: "Referral source / organisation", referrerName: "Referrer name",
  referrerRole: "Role / relationship to participant", referrerPhone: "Referrer phone", referrerEmail: "Referrer email",
  contactMethod: "Preferred contact method", contactMethodOther: "Preferred contact (other)", referrerConsent: "Referrer has consent from participant/guardian",
  participantName: "Participant full name", preferredName: "Preferred name / pronouns", dob: "Date of birth", gender: "Gender", genderOther: "Gender (other)",
  address: "Address", participantPhone: "Participant phone", participantEmail: "Participant email", language: "Primary language",
  interpreter: "Interpreter required", diagnosis: "Disability / primary diagnosis", otherDiagnoses: "Other diagnoses / comorbidities",
  accommodation: "Current accommodation", accommodationOther: "Accommodation (other)",
  ndisNumber: "NDIS number", planStart: "Plan start date", planEnd: "Plan end date", planManagement: "Plan management",
  planManager: "Plan manager name & contact", budgetLines: "Plan budget lines to use", urgent: "Seeking short-term / urgent supports", urgency: "Urgency details",
  services: "Requested supports", servicesOther: "Requested supports (other)", goals: "Participant goals / reason for referral",
  medical: "Medical conditions / allergies / medications", mobility: "Mobility / aids used", behaviours: "Behaviours of concern / triggers",
  risks: "Known risks", plans: "Existing plans", plansOther: "Existing plans (other)",
  communication: "Communication style / requirements", sensory: "Sensory needs / environmental triggers", cultural: "Cultural / religious considerations",
  genderMatched: "Require gender-matched staff", currentProviders: "Current provider(s)", supportCoordinator: "Support coordinator name & contact",
  allied: "Key allied health professionals", attachments: "Documents available", attachmentsOther: "Documents available (other)",
  emergencyName: "Emergency contact name", emergencyRelationship: "Emergency contact relationship", emergencyPhone: "Emergency contact phone",
  guardianName: "Participant / guardian name", guardianRelationship: "Relationship to participant", consentSignature: "Typed signature (consent)",
};

const Referral = () => {
  const [status, setStatus] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const loadedAt = React.useRef(Date.now());
  const { register, handleSubmit, watch } = useForm({ defaultValues: { referralDate: new Date().toISOString().slice(0, 10) } });
  const p = { reg: register, watch };
  const all = watch();
  const filled = Object.keys(LABELS).filter((k) => (Array.isArray(all[k]) ? all[k].length : all[k] && String(all[k]).trim())).length;
  const pct = Math.min(100, Math.round((filled / 30) * 100));
  const hasContact = [all.referrerPhone, all.referrerEmail, all.participantPhone, all.participantEmail].some((v) => v && String(v).trim());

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
      name: "NEW REFERRAL – " + who,
      email: data.referrerEmail || data.participantEmail || "",
      phone: data.referrerPhone || data.participantPhone || "",
      time: data.contactMethod || "",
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
                    Our team will contact you within 1 to 2 business days. If you have documents to share, please
                    email them to <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a> with the
                    participant name in the subject. For urgent referrals, call <a href="tel:+61430383697">0430 383 697</a>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                  <div className="mb-40 text-center">
                    <h2 className="mb-15">Merry Care Services Pty Ltd – Participant Referral Form</h2>
                    <p>
                      Email: <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a> | Phone:{" "}
                      <a href="tel:+61430383697">0430 383 697</a> | ABN: 98 643 229 743
                    </p>
                    <p style={{ marginTop: "10px" }}>
                      Participants, families and professionals can all use this form. Fill in as much as you know.
                      <strong> Only a phone number or email address is required</strong> so we can contact you.
                    </p>
                  </div>

                  <div style={{ position: "sticky", top: "125px", zIndex: 5, background: "#fff", padding: "10px 0", marginBottom: "30px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "6px" }}>
                      <span>{hasContact ? "✓ Contact details added, you can submit any time" : "Add a phone number or email to submit"}</span>
                      <span>{pct}% complete</span>
                    </div>
                    <div style={{ height: "8px", background: "#e6e6f2", borderRadius: "4px" }}>
                      <div style={{ height: "8px", width: pct + "%", background: BRAND, borderRadius: "4px", transition: "width .3s" }} />
                    </div>
                  </div>

                  <div style={{ position: "absolute", left: "-10000px" }} aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input type="text" id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>

                  <Section num={1} title="Referral information">
                    <Text reg={register} name="referralDate" label="Date of referral" type="date" />
                    <Text reg={register} name="referralSource" label="Referral source / organisation" />
                    <Text reg={register} name="referrerName" label="Referrer name" />
                    <Text reg={register} name="referrerRole" label="Role / relationship to participant" placeholder="e.g. Self, parent, support coordinator" />
                    <Text reg={register} name="referrerPhone" label="Phone" type="tel" />
                    <Text reg={register} name="referrerEmail" label="Email" type="email" />
                    <Choice {...p} name="contactMethod" label="Preferred contact method" options={["Phone", "Email", "WhatsApp", "Other"]} other />
                    <Choice {...p} name="referrerConsent" label="Does the referrer have consent from the participant/guardian to refer?" options={["Yes", "No", "I am the participant"]} />
                  </Section>

                  <Section num={2} title="Participant details">
                    <Text reg={register} name="participantName" label="Participant full name" />
                    <Text reg={register} name="preferredName" label="Preferred name / pronouns" />
                    <Text reg={register} name="dob" label="Date of birth" type="date" />
                    <Text reg={register} name="address" label="Address" />
                    <Text reg={register} name="participantPhone" label="Phone" type="tel" />
                    <Text reg={register} name="participantEmail" label="Email" type="email" />
                    <Choice {...p} name="gender" label="Gender" options={["Male", "Female", "Non-binary", "Prefer not to say", "Other"]} other />
                    <Text reg={register} name="language" label="Primary language" />
                    <div className="col-md-6">
                      <Choice {...p} name="interpreter" label="Interpreter required?" options={["Yes", "No"]} />
                    </div>
                    <Text reg={register} name="diagnosis" label="Disability / primary diagnosis (brief)" />
                    <Text reg={register} name="otherDiagnoses" label="Other diagnoses / comorbidities" />
                    <Choice {...p} name="accommodation" label="Current accommodation type" options={["Own home", "Rented", "Supported accommodation", "Family home", "Other"]} other />
                  </Section>

                  <Section num={3} title="NDIS / Funding details">
                    <Text reg={register} name="ndisNumber" label="NDIS number" />
                    <Text reg={register} name="planManager" label="Plan manager name & contact" />
                    <Text reg={register} name="planStart" label="Plan start date" type="date" />
                    <Text reg={register} name="planEnd" label="Plan end date" type="date" />
                    <Choice {...p} name="planManagement" label="How is the plan managed?" options={["Plan-managed", "Self-managed", "NDIA-managed", "Not sure"]} />
                    <Text reg={register} name="budgetLines" label="Current plan budget lines to use (if known)" half={false} />
                    <Choice {...p} name="urgent" label="Is the participant seeking short-term / urgent supports?" options={["Yes", "No"]} />
                    {all.urgent === "Yes" && <Area reg={register} name="urgency" label="Please describe the urgency" />}
                  </Section>

                  <Section num={4} title="Requested support / referral reason">
                    <Choice
                      {...p}
                      name="services"
                      label="Supports requested (tick all that apply)"
                      multi
                      other
                      options={[
                        "Daily Personal Activities",
                        "Supported Independent Living (SIL) / Live-in supports",
                        "Community Participation / Community Access",
                        "Short-term Accommodation / Respite",
                        "Capacity Building / Skill Development",
                        "Specialist Support Coordination",
                        "Nursing / Clinical Supports",
                        "Transport assistance",
                        "Other",
                      ]}
                    />
                    <Area reg={register} name="goals" label="Summary of participant goals / reason for referral" />
                  </Section>

                  <Section num={5} title="Health, safety & risks">
                    <Area reg={register} name="medical" label="Medical conditions / allergies / medications" />
                    <Text reg={register} name="mobility" label="Mobility / aids used" />
                    <Text reg={register} name="behaviours" label="Behaviours of concern / triggers" />
                    <Text reg={register} name="risks" label="Known risks (wandering, choking, aggression, falls, etc.)" half={false} />
                    <Choice {...p} name="plans" label="Existing plans (tick all that apply)" multi other options={["Behaviour Support Plan", "Health Plan", "Epilepsy Plan", "Medication Chart", "Other"]} />
                  </Section>

                  <Section num={6} title="Communication & support needs">
                    <Text reg={register} name="communication" label="Communication style / requirements" />
                    <Text reg={register} name="sensory" label="Sensory needs / environmental triggers" />
                    <Text reg={register} name="cultural" label="Cultural / religious considerations" />
                    <Choice {...p} name="genderMatched" label="Require gender-matched staff?" options={["Yes", "No", "Prefer not to say"]} />
                  </Section>

                  <Section num={7} title="Current support & allied professionals">
                    <Text reg={register} name="currentProviders" label="Current provider(s)" />
                    <Text reg={register} name="supportCoordinator" label="Support coordinator name & contact" />
                    <Area reg={register} name="allied" label="Key allied health professionals (OT, Physio, Speech, Psych, GP)" />
                    <Choice
                      {...p}
                      name="attachments"
                      label="Documents you can send us (tick all that apply)"
                      multi
                      other
                      options={["NDIS plan copy", "OT report", "Behaviour support plan", "Medication list", "Medical report", "Recent allied health reports", "Consent form", "Other"]}
                    />
                    {Array.isArray(all.attachments) && all.attachments.length > 0 && (
                      <div className="col-12">
                        <p className="mb-20" style={{ fontSize: "15px" }}>
                          Please email these to <a href="mailto:sukhan@merrycare.com.au">sukhan@merrycare.com.au</a> with the participant name in the subject line.
                        </p>
                      </div>
                    )}
                  </Section>

                  <Section num={8} title="Emergency contact">
                    <Text reg={register} name="emergencyName" label="Name" />
                    <Text reg={register} name="emergencyRelationship" label="Relationship" />
                    <Text reg={register} name="emergencyPhone" label="Phone" type="tel" />
                  </Section>

                  <Section num={9} title="Consent & privacy">
                    <div className="col-12">
                      <p className="mb-20">
                        By typing your name below, you confirm informed consent has been obtained from the participant
                        (or guardian) for this referral. We handle all information under our{" "}
                        <Link href="/privacy"><a>Privacy Policy</a></Link>.
                      </p>
                    </div>
                    <Text reg={register} name="guardianName" label="Participant / guardian name" />
                    <Text reg={register} name="guardianRelationship" label="Relationship to participant" />
                    <Text reg={register} name="consentSignature" label="Typed signature" placeholder="Type your full name" />
                  </Section>

                  {status === "contact" && !hasContact && (
                    <p className="mb-20 text-center" style={{ color: "#c0392b", fontWeight: 600 }}>
                      Please enter at least one phone number or email address (section 1 or 2) so we can contact you.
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
