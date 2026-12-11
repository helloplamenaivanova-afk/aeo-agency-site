import { ASSISTANTS, AUDIT_OFFER, BRAND_NAME } from "@/config/site";

export const exampleQuestions = [
  "Who’s a reliable furnace repair company in northwest Calgary?",
  "What’s the best bookkeeping service for a small online shop?",
  "Recommend a family dentist near Kensington who’s good with kids.",
  "Which physio clinics near me have the best reviews?",
];

export const comparison = {
  caption: "How a search results page differs from an answer from an AI assistant",
  columns: ["A page of search results", "An answer from an AI assistant"],
  rows: [
    ["A list of links to scan and compare", "A few names, picked for you"],
    ["You decide who looks credible", "The assistant decides who looks credible"],
    ["Page two is still there", "There is no page two"],
    ["Ranking is the goal", "Being named, and described accurately, is the goal"],
  ],
} as const;

export const levers = [
  {
    title: "Reviews",
    body: "Assistants pay attention to what customers say about you. We look at how many reviews you have, how recent they are, what they mention and how you reply, then help you build a steady, honest habit of asking for them.",
  },
  {
    title: "Google Business Profile",
    body: "For local questions, your profile is one of the most important things an assistant can read. We check your categories, services, hours, photos and description, and fix what’s missing or out of date.",
  },
  {
    title: "Consistent business details",
    body: "Your name, address, phone number and hours should read the same everywhere: your website, directories, maps and social profiles. Mismatches make it harder for an assistant to be sure it’s talking about you.",
  },
  {
    title: "A clear, well-structured website",
    body: "Plain descriptions of what you do, where you do it and who it’s for, on pages that both people and machines can follow. We add structured data so the basics are easy to read without guesswork.",
  },
  {
    title: "Credible mentions elsewhere",
    body: "Local news, industry associations, community directories and trustworthy ‘best of’ lists. We find the real places your business deserves to be mentioned and help you earn your way onto them.",
  },
] as const;

export const wontDo = [
  "Write, buy or incentivize fake reviews",
  "Pay for links or planted mentions",
  "Stuff your pages with keywords",
  "Promise you a guaranteed spot in any answer",
];

export const auditChecks = [
  `We put realistic customer questions to ${ASSISTANTS.slice(0, -1).join(", ")} and ${ASSISTANTS.at(-1)}, and record whether you come up and what they say.`,
  "Your reviews and Google Business Profile, against what’s typical for your category.",
  "Your name, address, phone number and hours across major directories and maps.",
  "Your website’s clarity, structure and structured data.",
  "Where credible mentions of your business exist, and where they’re missing.",
];

export const auditDeliverables = [
  "A plain-English report of what we found, with the actual answers the assistants gave.",
  "A prioritized list of fixes, marked by effort, that you can do yourself or hand to us.",
  "A short call to walk through it and answer your questions.",
];

export const steps = [
  {
    title: "Request",
    body: "Send us your email and website using the form below.",
  },
  {
    title: "Audit",
    body: "We test the assistants, check the evidence and write it up.",
  },
  {
    title: "Walkthrough",
    body: "We go through what we found together, in plain language.",
  },
  {
    title: "Ongoing, if you want it",
    body: "Monthly optimization, priced after your audit. No obligation.",
  },
] as const;

export const faqs = [
  {
    question: "What is answer engine optimization (AEO)?",
    answer: `It’s the work of making your business easy for AI assistants to find, understand and recommend. When someone asks ChatGPT or Google’s AI Overviews for “a good dentist near me”, the assistant pulls together an answer from what it can find and trust about the businesses that might fit. AEO is about making sure what it finds about you is accurate, consistent and convincing.`,
  },
  {
    question: "How is it different from SEO?",
    answer:
      "They overlap, and good SEO habits help. The difference is the goal. SEO aims to rank a page in a list of links. AEO aims to get your business named inside a written answer, which leans heavily on reviews, your Google Business Profile, consistent details across the web and what other credible sources say about you. We see it as the next layer on top of SEO, not a replacement for it.",
  },
  {
    question: "Which AI assistants do you look at?",
    answer: `${ASSISTANTS.slice(0, -1).join(", ")} and ${ASSISTANTS.at(-1)}. Each draws on slightly different sources, which is why we focus on the fundamentals they all rely on rather than tricks aimed at one of them.`,
  },
  {
    question: "How long does it take to see a difference?",
    answer:
      "Some fixes, like correcting your hours or filling out your Google Business Profile, can be done within days. When the assistants pick those changes up varies from tool to tool, and isn’t in anyone’s control. Building reviews and credible mentions is steady work over months. Your audit will give you a realistic picture of where you’re starting from.",
  },
  {
    question: "Can you guarantee my business will be recommended?",
    answer:
      "No. Nobody can honestly guarantee that an AI assistant will recommend a particular business. The companies behind them don’t publish how answers are chosen, and answers change from one day to the next. What we can promise is careful, evidence-based work on the things these tools rely on, and straight reporting on what we see. Be wary of anyone who promises more.",
  },
  {
    question: "Is the audit really free?",
    answer: `Yes, for founding clients. The ${AUDIT_OFFER.name} is normally ${AUDIT_OFFER.regularPrice}. There’s no obligation afterwards. If ongoing help makes sense, ${BRAND_NAME} will tell you what a monthly plan would cost once we know what needs doing.`,
  },
] as const;
