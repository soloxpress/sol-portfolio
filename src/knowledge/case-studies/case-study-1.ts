import type { KnowledgeCaseStudy } from "../../types/knowledge";

// Structured knowledge for Case Study 1: AI Evaluation Framework
export const caseStudy1Knowledge: KnowledgeCaseStudy = {
  slug: "case-study-1",
  title: "AI Evaluation Framework for Enterprise Product",
  summary: "Built a comprehensive evaluation framework to measure AI output quality, reduce hallucinations, and establish governance processes for a customer-facing AI assistant. Achieved 68% reduction in hallucination rate and 24% increase in customer satisfaction.",

  facts: [
    {
      question: "What was the problem?",
      answer: "An enterprise AI assistant was shipping inconsistent responses with occasional hallucinations, eroding customer trust. No systematic evaluation process existed, and the team lacked visibility into AI performance."
    },
    {
      question: "What was Sol's role?",
      answer: "Lead Content Designer & AI Evaluation Lead. Designed evaluation rubrics and test sets, established red-teaming protocols, led cross-functional workshops, and partnered with engineering to implement automated testing."
    },
    {
      question: "What were the key constraints?",
      answer: "Tight 6-week launch timeline, cross-functional stakeholders with competing priorities, and limited ML/data science resources on the team."
    },
    {
      question: "What were the key decisions Sol made?",
      answer: "Prioritized human-in-the-loop evaluation over fully automated metrics, built test sets from real customer queries (not synthetic data), created a 5-point rubric covering accuracy/tone/safety/helpfulness, and implemented weekly review cadences."
    },
    {
      question: "What were the outcomes?",
      answer: "Hallucination rate decreased 68%, customer satisfaction increased 24%, review cycle time decreased 40%. Test set and rubrics were adopted as company standard and referenced in 3 follow-on AI projects."
    },
    {
      question: "What did Sol learn?",
      answer: "What worked: Early eng involvement, real customer queries in test sets, weekly review cadence. What to improve: Earlier alignment on quality thresholds, more tooling investment, better documentation for handoff."
    }
  ],

  keyOutcomes: [
    "↓ 68% hallucination rate",
    "↑ 24% customer satisfaction",
    "↓ 40% review cycle time",
    "Framework adopted as company standard",
    "Referenced in 3 follow-on AI projects"
  ]
};
