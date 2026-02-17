import type { KnowledgeAIPractice } from "../types/knowledge";

// Structured AI Practice knowledge for chatbot retrieval (Phase 2)
export const aiPracticeKnowledge: KnowledgeAIPractice = {
  framework: {
    principles: [
      "Responsible by design: AI systems must be safe, transparent, and aligned with user needs",
      "Measurable quality: Define clear quality thresholds and build evaluation frameworks",
      "Human-centered outcomes: AI should augment human capability, not replace judgment"
    ],
    approach: "Treat AI as a design material with unique properties: probabilistic, context-dependent, and capable of unpredictable failures. Design with harm mitigation, bias awareness, and human oversight from day one."
  },

  evaluation: {
    methods: [
      "Build test sets from real user queries (not synthetic data)",
      "Define rubrics covering accuracy, tone, safety, and helpfulness",
      "Systematic red-teaming for adversarial inputs and edge cases",
      "Human-in-the-loop review with cross-functional teams",
      "Continuous monitoring post-launch"
    ],
    tools: [
      "5-point evaluation rubrics",
      "Test sets with 100+ real queries",
      "Automated quality regression alerts",
      "Weekly review cadences"
    ]
  },

  workflows: [
    {
      name: "Prompt Engineering + Guardrails",
      description: "Design prompts with explicit constraints (scope, tone, format). Layer in guardrails to catch out-of-bounds responses. Include anti-hallucination instructions and clear fallback behavior."
    },
    {
      name: "Review Loops & Iteration",
      description: "Establish weekly review cycles where the team evaluates edge cases, refines rubrics, and updates test sets. Tight feedback loop ensures quality doesn't drift."
    },
    {
      name: "Cross-Functional Alignment",
      description: "Run workshops with eng, product, and data science to define quality thresholds collaboratively. Ensures technical feasibility, business alignment, and user-centered outcomes."
    }
  ],

  governance: {
    considerations: [
      "Transparency: Users should know when they're interacting with AI",
      "Bias awareness: Test for representational harm across user segments",
      "Human oversight: Design workflows with clear escalation paths",
      "Privacy: Minimal data collection, strict PII handling",
      "Continuous accountability: Ongoing review processes and incident response"
    ]
  }
};

// FAQ for AI Practice questions
export const aiPracticeFAQ = [
  {
    question: "What is Sol's AI practice framework?",
    answer: "Sol's AI framework centers on three principles: 1) Responsible by design (safe, transparent, aligned with user needs), 2) Measurable quality (clear thresholds and evaluation frameworks), 3) Human-centered outcomes (augment capability, not replace judgment)."
  },
  {
    question: "How does Sol evaluate AI systems?",
    answer: "Sol uses a combination of: rubrics & test sets built from real user queries, systematic red-teaming for edge cases, human-in-the-loop review with cross-functional teams, and continuous monitoring post-launch."
  },
  {
    question: "What are Sol's AI governance principles?",
    answer: "Sol's governance approach includes transparency (clear AI disclosure), bias awareness (testing across user segments), human oversight (escalation paths), privacy by default (minimal data collection), and continuous accountability (ongoing review)."
  },
  {
    question: "What metrics does Sol track for AI impact?",
    answer: "Sol measures AI impact across two dimensions: Productivity (time saved, reduced support burden, faster iterations) and Quality (hallucination rate reduction, user satisfaction, compliance adherence). He also tracks leading indicators like test coverage and rubric completeness."
  }
];
