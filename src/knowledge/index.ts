// Central knowledge base registry for chatbot (Phase 2)

export { profileKnowledge, profileFAQ } from "./profile";
export { aiPracticeKnowledge, aiPracticeFAQ } from "./ai-practice";
export { allCaseStudiesKnowledge, getCaseStudyKnowledge } from "./case-studies";
export { guardrailConfig, systemPrompt } from "./guardrails";

import { profileKnowledge, profileFAQ } from "./profile";
import { aiPracticeKnowledge, aiPracticeFAQ } from "./ai-practice";
import { allCaseStudiesKnowledge } from "./case-studies";
import { guardrailConfig } from "./guardrails";

// Aggregate all knowledge for easy access
export const knowledgeBase = {
  profile: profileKnowledge,
  aiPractice: aiPracticeKnowledge,
  caseStudies: allCaseStudiesKnowledge,
  guardrails: guardrailConfig
};

// Aggregate all FAQs
export const allFAQs = [
  ...profileFAQ,
  ...aiPracticeFAQ,
  ...allCaseStudiesKnowledge.flatMap(cs => cs.facts)
];

// Simple search function (Phase 2: replace with semantic search)
export function searchKnowledge(query: string) {
  const lowerQuery = query.toLowerCase();
  return allFAQs.filter(faq =>
    faq.question.toLowerCase().includes(lowerQuery) ||
    faq.answer.toLowerCase().includes(lowerQuery)
  );
}
