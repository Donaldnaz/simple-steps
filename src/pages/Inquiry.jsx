import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  contact,
  contactMethods,
  disclaimer,
  inquiryCountries,
  inquiryGoals,
} from "../data/content";

const STEPS = ["country", "goal", "contact", "review"];

const railLabels = {
  country: "Country",
  goal: "Goal",
  contact: "Contact",
  review: "Review",
};

const followUp = {
  email: "We reply by email.",
  phone: "We follow up by phone.",
  whatsapp: "We follow up on WhatsApp.",
};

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

function countryName(answers) {
  if (answers.country === "other") return answers.otherCountry.trim();
  return inquiryCountries.find((item) => item.id === answers.country)?.label ?? "";
}

function goalName(id) {
  return inquiryGoals.find((item) => item.id === id)?.label ?? "";
}

function methodName(id) {
  return contactMethods.find((item) => item.id === id)?.label ?? "";
}

function validate(step, answers) {
  const errors = {};
  if (step === "country") {
    if (!answers.country) errors.country = "Choose a country.";
    if (answers.country === "other" && answers.otherCountry.trim().length < 2) {
      errors.otherCountry = "Enter the country name.";
    }
  }
  if (step === "goal" && !answers.goal) {
    errors.goal = "Choose what you need help with.";
  }
  if (step === "contact") {
    if (answers.name.trim().length < 2) errors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) {
      errors.email = "Enter an email address we can reply to.";
    }
    if (answers.phone.replace(/\D/g, "").length < 7) {
      errors.phone = "Enter a phone number we can use.";
    }
    if (!answers.method) errors.method = "Choose how we should reach you.";
  }
  return errors;
}

function buildMailto(answers) {
  const country = countryName(answers);
  const lines = [
    `Name: ${answers.name.trim()}`,
    `Email: ${answers.email.trim()}`,
    `Phone: ${answers.phone.trim()}`,
    `Preferred contact: ${methodName(answers.method)}`,
    `Country: ${country}`,
    `Goal: ${goalName(answers.goal)}`,
    `Note: ${answers.note.trim() || "None"}`,
  ];
  const subject = `Simple Steps inquiry — ${country}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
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
  const [params] = useSearchParams();
  const requested = params.get("country");
  const initialCountry = ["usa", "canada", "other"].includes(requested) ? requested : "";
  const [answers, setAnswers] = useState(() => blankAnswers(initialCountry));
  const [index, setIndex] = useState(0);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const headingRef = useRef(null);
  const step = STEPS[index];

  useEffect(() => {
    document.title = "Start an inquiry — Simple Steps";
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [index, done]);

  function update(partial) {
    setAnswers((current) => ({ ...current, ...partial }));
    setErrors({});
  }

  function next() {
    const found = validate(step, answers);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setIndex((current) => Math.min(current + 1, STEPS.length - 1));
  }

  function back() {
    setErrors({});
    setIndex((current) => Math.max(current - 1, 0));
  }

  function reset() {
    setDone(false);
    setIndex(0);
    setErrors({});
    setAnswers(blankAnswers());
  }

  const mailto = buildMailto(answers);
  const place = countryName(answers);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Inquiry</p>
        <h1 ref={headingRef} tabIndex={-1}>
          {done ? "Your inquiry is ready to send." : stepHeading(step)}
        </h1>
        <p className="deck">{done ? followUp[answers.method] : stepDeck(step)}</p>
      </header>

      {done ? (
        <div className="confirm">
          <p className="confirm-line">
            {place} · {goalName(answers.goal)} · {answers.name.trim()}
          </p>
          <p>
            Open your email to deliver these answers to Simple Steps. We see the inquiry after that email is sent. This page does not store it.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={mailto}>
              Email this inquiry
            </a>
            <button type="button" className="button button-ghost" onClick={reset}>
              Start another inquiry
            </button>
          </div>
          <p className="confirm-contact">
            Or reach the desk at <a href={`mailto:${contact.email}`}>{contact.email}</a>,{" "}
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>, or WhatsApp{" "}
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              {contact.whatsappDisplay}
            </a>
            .
          </p>
          <p className="disclaimer">{disclaimer}</p>
        </div>
      ) : (
        <div className="inquiry-layout">
          <ol className="step-rail" aria-label="Inquiry progress">
            {STEPS.map((name, stepIndex) => {
              const state = stepIndex === index ? "is-current" : stepIndex < index ? "is-done" : "";
              return (
                <li key={name} className={state}>
                  <span>0{stepIndex + 1}</span>
                  {railLabels[name]}
                </li>
              );
            })}
          </ol>

          <form
            className="inquiry-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              if (step === "review") setDone(true);
              else next();
            }}
          >
            <p className="step-count">
              Step {index + 1} of {STEPS.length}
            </p>

            {step === "country" ? (
              <>
                <ChoiceGroup
                  legend="Country"
                  name="country"
                  options={inquiryCountries}
                  value={answers.country}
                  onChange={(country) => update({ country })}
                  error={errors.country}
                  hideLegend
                />
                {answers.country === "other" ? (
                  <label className="field">
                    <span>Country name</span>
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
                legend="Goal"
                name="goal"
                options={inquiryGoals}
                value={answers.goal}
                onChange={(goal) => update({ goal })}
                error={errors.goal}
                hideLegend
              />
            ) : null}

            {step === "contact" ? (
              <fieldset className="contact-fields">
                <legend className="sr-only">Your details</legend>
                <label className="field">
                  <span>Name</span>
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
                  <span>Email</span>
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
                  <span>Phone</span>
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
                  legend="Preferred way to reach you"
                  name="method"
                  options={contactMethods}
                  value={answers.method}
                  onChange={(method) => update({ method })}
                  error={errors.method}
                />
                <label className="field">
                  <span>Note, optional</span>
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
                  <dt>Country</dt>
                  <dd>{place}</dd>
                </div>
                <div>
                  <dt>Goal</dt>
                  <dd>{goalName(answers.goal)}</dd>
                </div>
                <div>
                  <dt>Name</dt>
                  <dd>{answers.name.trim()}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{answers.email.trim()}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{answers.phone.trim()}</dd>
                </div>
                <div>
                  <dt>Preferred contact</dt>
                  <dd>{methodName(answers.method)}</dd>
                </div>
                <div>
                  <dt>Note</dt>
                  <dd className="review-note">{answers.note.trim() || "None"}</dd>
                </div>
              </dl>
            ) : null}

            <div className="form-actions">
              {index > 0 ? (
                <button type="button" className="button button-ghost" onClick={back}>
                  Back
                </button>
              ) : (
                <Link className="button button-ghost" to="/">
                  Cancel
                </Link>
              )}
              <button type="submit" className="button button-primary">
                {step === "review" ? "Confirm and continue" : "Continue"}
              </button>
            </div>
            <p className="disclaimer">{disclaimer}</p>
          </form>
        </div>
      )}
    </div>
  );
}

function stepHeading(step) {
  if (step === "country") return "Where do you want to go?";
  if (step === "goal") return "What should we prepare?";
  if (step === "contact") return "How should we reach you?";
  return "Check this before you send.";
}

function stepDeck(step) {
  if (step === "country") {
    return "The United States and Canada are the main focus. Choose another country if the plan sits elsewhere.";
  }
  if (step === "goal") {
    return "Admission, a student visa, both, or help with the travel around a trip.";
  }
  if (step === "contact") {
    return "We use this only to follow up on this inquiry.";
  }
  return "Nothing is saved on this site. The next screen gives you an email with these answers filled in.";
}
