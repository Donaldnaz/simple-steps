import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { contact } from "../data/content";
import { fill } from "../i18n/copy";
import { useI18n } from "../i18n/LanguageContext";

const STEPS = ["country", "goal", "contact", "review"];

function blankAnswers(country = "") {
  return {
    country,
    otherCountry: "",
    goal: "",
    name: "",
    email: "",
    phone: "",
    method: "",
    note: "",
  };
}

function labelFor(list, id) {
  return list.find((item) => item.id === id)?.label ?? "";
}

function countryName(answers, countries) {
  if (answers.country === "other") return answers.otherCountry.trim();
  return labelFor(countries, answers.country);
}

function validate(step, answers, errors) {
  const found = {};
  if (step === "country") {
    if (!answers.country) found.country = errors.country;
    if (answers.country === "other" && answers.otherCountry.trim().length < 2) {
      found.otherCountry = errors.otherCountry;
    }
  }
  if (step === "goal" && !answers.goal) found.goal = errors.goal;
  if (step === "contact") {
    if (answers.name.trim().length < 2) found.name = errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) found.email = errors.email;
    if (answers.phone.replace(/\D/g, "").length < 7) found.phone = errors.phone;
    if (!answers.method) found.method = errors.method;
  }
  return found;
}

function inquiryDraft(answers, text) {
  const country = countryName(answers, text.inquiryCountries);
  const goal = labelFor(text.inquiryGoals, answers.goal);
  const method = labelFor(text.contactMethods, answers.method);
  const review = text.inquiry.review;
  const lines = [
    text.inquiry.mailLanguage,
    `${review.name}: ${answers.name.trim()}`,
    `${review.email}: ${answers.email.trim()}`,
    `${review.phone}: ${answers.phone.trim()}`,
    `${review.method}: ${method}`,
    `${review.country}: ${country}`,
    `${review.goal}: ${goal}`,
    `${review.note}: ${answers.note.trim() || text.inquiry.none}`,
  ];
  const subject = fill(text.inquiry.mailSubject, { country });
  const body = lines.join("\n");
  return { subject, body, country, goal, method };
}

async function deliverInquiry(answers, text) {
  const { subject, body } = inquiryDraft(answers, text);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(contact.email)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: answers.name.trim(),
        email: answers.email.trim(),
        phone: answers.phone.trim(),
        message: body,
        _replyto: answers.email.trim(),
        _subject: subject,
        _captcha: "false",
      }),
    });
    const payload = await response.json().catch(() => ({}));
    if (response.ok && String(payload.success) === "true") return "sent";
  } catch {
    return "failed";
  }
  return "failed";
}

function ChoiceGroup({ legend, name, options, value, onChange, error, hideLegend = false }) {
  const errorId = `${name}-error`;
  return (
    <fieldset
      className="choice-set"
      aria-invalid={error ? "true" : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className={hideLegend ? "sr-only" : undefined}>{legend}</legend>
      <div className="choice-grid">
        {options.map((option) => (
          <label key={option.id} className={value === option.id ? "choice is-selected" : "choice"}>
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
            />
            <span>
              <span className="choice-title">{option.label}</span>
              {option.hint ? <span className="choice-hint">{option.hint}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export default function Inquiry() {
  const { copy } = useI18n();
  const text = copy.inquiry;
  const [params] = useSearchParams();
  const requested = params.get("country");
  const initialCountry = ["usa", "canada", "other"].includes(requested) ? requested : "";
  const [answers, setAnswers] = useState(() => blankAnswers(initialCountry));
  const [index, setIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState("");
  const headingRef = useRef(null);
  const sendId = useRef(0);
  const step = STEPS[index];

  useEffect(() => {
    document.title = text.title;
  }, [text.title]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [index, done, copy]);

  function update(partial) {
    setAnswers((current) => ({ ...current, ...partial }));
    setErrors({});
  }

  function next() {
    const found = validate(step, answers, text.errors);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setIndex((current) => Math.min(current + 1, STEPS.length - 1));
  }

  function back() {
    setErrors({});
    setIndex((current) => Math.max(current - 1, 0));
  }

  function reset() {
    sendId.current += 1;
    setDone(false);
    setSending(false);
    setSendFailed("");
    setIndex(0);
    setErrors({});
    setAnswers(blankAnswers());
  }

  const place = countryName(answers, copy.inquiryCountries);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">{text.eyebrow}</p>
        <h1 ref={headingRef} tabIndex={-1}>
          {done ? text.headings.done : text.headings[step]}
        </h1>
        <p className="deck">{done ? text.followUp[answers.method] : text.decks[step]}</p>
      </header>

      {done ? (
        <div className="confirm">
          <p className="confirm-line">
            {place} · {labelFor(copy.inquiryGoals, answers.goal)} · {answers.name.trim()}
          </p>
          <p>{fill(text.confirmBody, { email: contact.email })}</p>
          <div className="hero-actions">
            <button type="button" className="button button-primary" onClick={reset}>
              {text.another}
            </button>
          </div>
          <p className="confirm-contact">
            {text.reach} <a href={`mailto:${contact.email}`}>{contact.email}</a>,{" "}
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>, {text.orWhatsapp}{" "}
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              {contact.whatsappDisplay}
            </a>
            .
          </p>
          <p className="disclaimer">{copy.disclaimer}</p>
        </div>
      ) : (
        <div className="inquiry-layout">
          <ol className="step-rail" aria-label={text.progress}>
            {STEPS.map((name, stepIndex) => {
              const state = stepIndex === index ? "is-current" : stepIndex < index ? "is-done" : "";
              return (
                <li key={name} className={state}>
                  <span>0{stepIndex + 1}</span>
                  {text.rails[name]}
                </li>
              );
            })}
          </ol>

          <form
            className="inquiry-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (step !== "review") {
                next();
                return;
              }
              const id = sendId.current + 1;
              sendId.current = id;
              setSending(true);
              setSendFailed("");
              const pending = deliverInquiry(answers, copy);
              const release = window.setTimeout(() => {
                if (sendId.current !== id) return;
                setSending(false);
                setDone(true);
              }, 1500);
              pending.then((outcome) => {
                window.clearTimeout(release);
                if (sendId.current !== id) return;
                setSending(false);
                if (outcome === "sent") setDone(true);
                else {
                  setDone(false);
                  setSendFailed("failed");
                }
              });
            }}
          >
            <p className="step-count">{fill(text.stepCount, { current: index + 1, total: STEPS.length })}</p>

            {step === "country" ? (
              <>
                <ChoiceGroup
                  legend={text.rails.country}
                  name="country"
                  options={copy.inquiryCountries}
                  value={answers.country}
                  onChange={(country) => update({ country })}
                  error={errors.country}
                  hideLegend
                />
                {answers.country === "other" ? (
                  <label className="field">
                    <span>{text.countryName}</span>
                    <input
                      value={answers.otherCountry}
                      onChange={(event) => update({ otherCountry: event.target.value })}
                      maxLength={60}
                      autoComplete="country-name"
                      aria-invalid={errors.otherCountry ? "true" : undefined}
                      aria-describedby={errors.otherCountry ? "other-country-error" : undefined}
                    />
                    {errors.otherCountry ? (
                      <span id="other-country-error" className="field-error" role="alert">
                        {errors.otherCountry}
                      </span>
                    ) : null}
                  </label>
                ) : null}
              </>
            ) : null}

            {step === "goal" ? (
              <ChoiceGroup
                legend={text.rails.goal}
                name="goal"
                options={copy.inquiryGoals}
                value={answers.goal}
                onChange={(goal) => update({ goal })}
                error={errors.goal}
                hideLegend
              />
            ) : null}

            {step === "contact" ? (
              <fieldset className="contact-fields">
                <legend className="sr-only">{text.detailsLegend}</legend>
                <label className="field">
                  <span>{text.name}</span>
                  <input
                    value={answers.name}
                    onChange={(event) => update({ name: event.target.value })}
                    autoComplete="name"
                    maxLength={80}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name ? (
                    <span id="name-error" className="field-error" role="alert">
                      {errors.name}
                    </span>
                  ) : null}
                </label>
                <label className="field">
                  <span>{text.email}</span>
                  <input
                    type="email"
                    value={answers.email}
                    onChange={(event) => update({ email: event.target.value })}
                    autoComplete="email"
                    maxLength={120}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email ? (
                    <span id="email-error" className="field-error" role="alert">
                      {errors.email}
                    </span>
                  ) : null}
                </label>
                <label className="field">
                  <span>{text.phone}</span>
                  <input
                    type="tel"
                    value={answers.phone}
                    onChange={(event) => update({ phone: event.target.value })}
                    autoComplete="tel"
                    maxLength={30}
                    aria-invalid={errors.phone ? "true" : undefined}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone ? (
                    <span id="phone-error" className="field-error" role="alert">
                      {errors.phone}
                    </span>
                  ) : null}
                </label>
                <ChoiceGroup
                  legend={text.methodLegend}
                  name="method"
                  options={copy.contactMethods}
                  value={answers.method}
                  onChange={(method) => update({ method })}
                  error={errors.method}
                />
                <label className="field">
                  <span>{text.note}</span>
                  <textarea
                    value={answers.note}
                    onChange={(event) => update({ note: event.target.value })}
                    maxLength={500}
                    rows={4}
                  />
                </label>
              </fieldset>
            ) : null}

            {step === "review" ? (
              <dl className="review-list">
                <div>
                  <dt>{text.review.country}</dt>
                  <dd>{place}</dd>
                </div>
                <div>
                  <dt>{text.review.goal}</dt>
                  <dd>{labelFor(copy.inquiryGoals, answers.goal)}</dd>
                </div>
                <div>
                  <dt>{text.review.name}</dt>
                  <dd>{answers.name.trim()}</dd>
                </div>
                <div>
                  <dt>{text.review.email}</dt>
                  <dd>{answers.email.trim()}</dd>
                </div>
                <div>
                  <dt>{text.review.phone}</dt>
                  <dd>{answers.phone.trim()}</dd>
                </div>
                <div>
                  <dt>{text.review.method}</dt>
                  <dd>{labelFor(copy.contactMethods, answers.method)}</dd>
                </div>
                <div>
                  <dt>{text.review.note}</dt>
                  <dd className="review-note">{answers.note.trim() || text.none}</dd>
                </div>
              </dl>
            ) : null}

            {sendFailed === "failed" ? (
              <p className="field-error" role="alert">
                {text.sendFailed}
              </p>
            ) : null}

            <div className="form-actions">
              {index > 0 ? (
                <button type="button" className="button button-ghost" onClick={back}>
                  {text.back}
                </button>
              ) : (
                <Link className="button button-ghost" to="/">
                  {text.cancel}
                </Link>
              )}
              <button type="submit" className="button button-primary" disabled={sending}>
                {sending ? text.sending : step === "review" ? text.confirm : text.continue}
              </button>
            </div>
            <p className="disclaimer">{copy.disclaimer}</p>
          </form>
        </div>
      )}
    </div>
  );
}
