// Central registry for case study knowledge
export { caseStudy1Knowledge } from "./case-study-1";
export { ovoQuoteSwitchKnowledge } from "./ovo-quote-switch";

import { caseStudy1Knowledge } from "./case-study-1";
import { ovoQuoteSwitchKnowledge } from "./ovo-quote-switch";

export const allCaseStudiesKnowledge = [
  caseStudy1Knowledge,
  ovoQuoteSwitchKnowledge
];

// Helper to retrieve case study by slug
export function getCaseStudyKnowledge(slug: string) {
  return allCaseStudiesKnowledge.find(cs => cs.slug === slug);
}
