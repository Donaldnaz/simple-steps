// Replace the email in this file before sharing the site publicly.
export const contact = {
  email: "hello@simplesteps.example",
  phoneDisplay: "+1 709 209 2166",
  phoneHref: "tel:+17092092166",
  whatsappDisplay: "+234 812 365 4228",
  whatsappHref: "https://wa.me/2348123654228",
};

export const disclaimer =
  "Universities and embassies make the official decisions. Simple Steps prepares the package and guides the steps.";

export const services = [
  {
    id: "admissions",
    kicker: "Before the visa",
    title: "University admissions",
    summary:
      "A school offer is the start of most visa files. We compare programs and assemble the application.",
    body: "Most visa files start with a school offer. We help you compare programs against your grades, budget, and intake, then assemble the application: forms, transcripts, test scores, and any essay the school asks for.",
    points: [
      "A shortlist matched to grades, budget, and intake",
      "Application forms, transcripts, and test scores in one set",
      "Essays and supporting letters the school actually asks for",
    ],
  },
  {
    id: "us-visas",
    kicker: "United States",
    title: "US student visas",
    summary:
      "After the Form I-20, we prepare the F-1 file and rehearse the visa interview.",
    body: "After a US school issues the Form I-20, we prepare the F-1 student visa file. The file usually includes the passport, the SEVIS fee, financial evidence, and the DS-160 details for the interview. We rehearse the interview with you. The consular officer decides the visa.",
    points: [
      "Program list and applications for a realistic intake",
      "Form I-20 from a SEVP-certified school",
      "Interview file: passport, SEVIS fee, financial evidence, and DS-160",
    ],
  },
  {
    id: "canada-permits",
    kicker: "Canada",
    title: "Canada study permits",
    summary:
      "We prepare the study permit package after a letter of acceptance, including the travel visa when the file includes one.",
    body: "Canada uses a study permit for the period of study. We prepare that package after a letter of acceptance from a designated learning institution, and we include the travel visa when the application calls for one. The package usually covers proof of funds, biometrics, and a provincial attestation letter when that application requires one.",
    points: [
      "Programs at a designated learning institution",
      "Letter of acceptance before the study permit",
      "Proof of funds, biometrics, and a provincial attestation letter when required",
    ],
  },
  {
    id: "other-countries",
    kicker: "Wider map",
    title: "Other countries",
    summary:
      "The United Kingdom, Australia, and other destinations follow the same order: admission, then the visa file.",
    body: "The United Kingdom, Australia, and other destinations are available when you already know where you want to go. The order stays the same: admission first, then the visa file. These files sit beside the United States and Canada work, and they stay secondary to it.",
    points: [
      "United Kingdom, Australia, and other destinations on request",
      "Admission first, then the visa file",
      "Name the country in the inquiry and we confirm we can take the file",
    ],
  },
  {
    id: "travel",
    kicker: "The trip",
    title: "Travel support",
    summary:
      "Once the study or visa plan is set, we line up timing and the documents you carry.",
    body: "When the study or visa plan is in place, we help with the trip around it: departure timing, a document checklist, and what to carry. Ticket booking sits outside this service. The work here is the checklist and the timing.",
    points: [
      "Departure timing around the school intake or visa date",
      "A checklist of documents to carry",
      "A pre-departure list of what to arrange before you fly",
    ],
  },
];

export const countries = [
  {
    id: "united-states",
    inquiry: "usa",
    name: "United States",
    role: "Primary",
    summary:
      "Admission first, then the F-1 student visa. We organize the school application, the Form I-20, and the interview file.",
    body: "A US student file moves in a fixed order. You apply to schools, a SEVP-certified school issues the Form I-20, and only then does the F-1 visa interview make sense. Simple Steps keeps that order visible: program choice, the offer, the I-20, the SEVIS fee, financial evidence, the DS-160, and interview practice.",
    points: [
      "School shortlist and applications for the intake you can make",
      "Form I-20 before any visa appointment",
      "A single interview file, rehearsed before you go",
    ],
  },
  {
    id: "canada",
    inquiry: "canada",
    name: "Canada",
    role: "Primary",
    summary:
      "A letter of acceptance from a designated learning institution, then the study permit package.",
    body: "A Canada file starts with a program at a designated learning institution and a letter of acceptance. From there we prepare the study permit: funds, biometrics, and a provincial attestation letter when the province requires one. If the application also needs a travel visa, that document stays in the same package.",
    points: [
      "Programs at a designated learning institution",
      "Study permit package built on the letter of acceptance",
      "Funds, biometrics, and the attestation letter when it applies",
    ],
  },
  {
    id: "other-destinations",
    inquiry: "other",
    name: "Other destinations",
    role: "Also available",
    summary:
      "The United Kingdom, Australia, and elsewhere, when that country is the plan and we can take the file.",
    body: "Name the country in the inquiry. We will tell you whether the file fits the same routine: admission, then the visa package, then the trip. We will also say what the school or embassy will ask you to show.",
    points: [
      "United Kingdom and Australia on request",
      "Other countries when the plan is already specific",
      "The same document routine as the US and Canada files",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Consult",
    summary:
      "You tell us the country and whether you need admission, a visa, or both. We say what the file needs and whether the timing is realistic.",
    youBring:
      "The country, your level of study or your travel dates, and any school list you already have.",
    weDo:
      "We name the service that fits, the documents still missing, and the order of admission and visa.",
  },
  {
    number: "02",
    title: "Prepare the package",
    summary:
      "We collect documents with you, complete the forms, and check the file against the school or visa checklist before anything is submitted.",
    youBring:
      "Passport, transcripts, test scores, and funds evidence, as the checklist asks for them.",
    weDo:
      "We assemble the package and check it against the school or visa list before submission.",
  },
  {
    number: "03",
    title: "Submit and follow through",
    summary:
      "You submit to the university or visa office. We track what is still open and prepare you for the next request, biometrics, or interview.",
    youBring:
      "The decision to submit, plus attendance at biometrics or the interview.",
    weDo:
      "We track outstanding items and prepare you for the next request. The university or embassy decides the outcome.",
  },
];

export const audiences = [
  {
    title: "Students",
    text: "A first degree or a graduate program, with the admission and the student visa kept in one file.",
  },
  {
    title: "Families",
    text: "One study plan, one checklist, and a clear order of what happens next.",
  },
  {
    title: "Travelers",
    text: "A trip that needs a document checklist and a realistic departure time.",
  },
];

export const practices = [
  {
    title: "One conversation first",
    text: "The inquiry asks for the country, the goal, and how to reach you. The follow-up is a working session on timing and documents.",
  },
  {
    title: "A checklist before the paperwork",
    text: "You receive a written list of documents before anyone asks you to gather scans, fees, or school forms.",
  },
  {
    title: "You stay the applicant",
    text: "Applications go out in your name. Simple Steps prepares the package and stays with the file through the next request, biometrics, or interview.",
  },
];

export const inquiryCountries = [
  {
    id: "usa",
    label: "United States",
    hint: "Admission and the F-1 student visa.",
  },
  {
    id: "canada",
    label: "Canada",
    hint: "Admission and the study permit.",
  },
  {
    id: "other",
    label: "Another country",
    hint: "United Kingdom, Australia, and other destinations.",
  },
];

export const inquiryGoals = [
  {
    id: "admission",
    label: "University admission",
    hint: "A school shortlist and the applications.",
  },
  {
    id: "visa",
    label: "Student visa",
    hint: "The visa file after you have a school plan.",
  },
  {
    id: "both",
    label: "Admission and visa",
    hint: "Both parts of the package, in order.",
  },
  {
    id: "travel",
    label: "Travel planning",
    hint: "Timing and the document checklist for a trip.",
  },
];

export const contactMethods = [
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
  { id: "whatsapp", label: "WhatsApp" },
];
