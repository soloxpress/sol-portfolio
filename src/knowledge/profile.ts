import type { KnowledgeProfile } from "../types/knowledge";

// Structured profile data for chatbot retrieval (Phase 2)
export const profileKnowledge: KnowledgeProfile = {
  name: "Solomon Osadolo",
  role: "Senior UX Content & Conversational Designer",
  positioning: "Senior UX content and conversational designer who ships clear, human experiences in complex domains, and who applies AI responsibly—through evaluation, governance, and system design—not hype.",

  experience: {
    years: 10,
    domains: [
      "AI-enabled UX",
      "Conversational design",
      "Content systems",
      "Enterprise SaaS",
      "Fintech",
      "B2B products"
    ],
    capabilities: [
      "AI evaluation frameworks",
      "Conversational design (voice & chat)",
      "Content strategy & systems",
      "Cross-functional leadership",
      "Prompt engineering & guardrails",
      "Test set design & red-teaming"
    ]
  },

  contact: {
    email: "your.email@example.com", // Update with actual
    linkedin: "https://linkedin.com/in/yourprofile", // Update with actual
    github: "https://github.com/yourprofile" // Update if applicable
  }
};

// Structured Q&A for common questions about Sol's background
export const profileFAQ = [
  {
    question: "What is Sol's background?",
    answer: "Sol is a senior UX content and conversational designer with 10+ years of experience designing for B2B and consumer products across fintech, enterprise SaaS, and AI-powered platforms."
  },
  {
    question: "What is Sol's area of expertise?",
    answer: "Sol specializes in AI-enabled UX, conversational design (voice & chat), content systems, and AI evaluation frameworks. He focuses on responsible AI practices, governance, and measurable outcomes."
  },
  {
    question: "What kind of roles is Sol looking for?",
    answer: "Sol is open to Senior/Staff IC roles in UX Content Design, Conversational Design, and AI-enabled UX. He's particularly interested in opportunities where he can apply responsible AI practices and build evaluation frameworks."
  },
  {
    question: "How can I contact Sol?",
    answer: `You can reach Sol via email at ${profileKnowledge.contact.email} or connect on LinkedIn at ${profileKnowledge.contact.linkedin}.`
  }
];
