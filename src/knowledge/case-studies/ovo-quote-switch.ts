import type { KnowledgeCaseStudy } from "../../types/knowledge";

// Structured knowledge for OVO Quote & Switch case study
export const ovoQuoteSwitchKnowledge: KnowledgeCaseStudy = {
  slug: "ovo-quote-switch",
  title: "Growth Content Design – OVO Quote & Switch",
  summary: "Redesigned OVO's quote and switch journey to increase conversion from 7% to 14.6% (108% uplift) through content hierarchy redesign, pricing clarity improvements, and systematic A/B testing.",

  facts: [
    {
      question: "What was the problem?",
      answer: "OVO Energy's quote and switch journey was underperforming against industry benchmarks. Users were abandoning at the tariff comparison page—the critical decision point where they chose between energy plans. 7% conversion rate with 68% abandonment at tariff comparison."
    },
    {
      question: "What was Sol's role?",
      answer: "Senior UX Content Designer. Led content hierarchy redesign for tariff comparison, designed pricing clarity improvements, created trust-building microcopy patterns, and ran structured A/B testing program."
    },
    {
      question: "What were the key constraints?",
      answer: "Marketing vs. transparency tension (marketing wanted bold savings claims, users needed clarity), Legal vs. clarity requirements (extensive disclaimers vs. user comprehension), and competing stakeholder objectives across teams."
    },
    {
      question: "What were the key decisions Sol made?",
      answer: "Restructured comparison page to surface decision-critical information first, changed savings presentation from percentages to absolute costs with context, collapsed legal disclaimers to reduce cognitive load, and ran sequential A/B tests to validate each change."
    },
    {
      question: "What were the outcomes?",
      answer: "Conversion increased from 7% to 14.6% (108% uplift), tariff comparison abandonment dropped 42%, progression to checkout increased 31%. Patterns were adopted in EV charging and Boiler Cover journeys. Review cycles shortened from 5 rounds to 2 rounds."
    },
    {
      question: "What did Sol learn?",
      answer: "What worked: Experimentation approach shifted stakeholder conversations to data-driven, clearer pricing outperformed marketing hype, progressive disclosure reduced cognitive load. What to improve: Earlier stakeholder alignment workshops, better tooling for rapid prototyping, document patterns sooner for systematic reuse."
    },
    {
      question: "What A/B tests were run?",
      answer: "Four sequential tests: Monthly cost vs. annual cost (monthly won, +18% conversion), savings percentage vs. absolute savings (absolute won, +12%), expanded vs. collapsed disclaimers (collapsed won, +9%), and tooltip vs. inline definitions (tooltip won, +6%)."
    },
    {
      question: "What was the system-level impact?",
      answer: "Beyond conversion uplift, the work created reusable patterns adopted across OVO: cost clarity pattern, trust badge components, and progressive disclosure templates became part of the design system. EV charging team saw +14% conversion, Boiler Cover saw +22% quote requests using these patterns."
    }
  ],

  keyOutcomes: [
    "7% → 14.6% conversion rate (+108% uplift)",
    "↓ 42% abandonment at tariff comparison",
    "+31% progression to checkout",
    "Patterns adopted in EV charging and Boiler Cover",
    "Review cycles shortened from 5 to 2 rounds"
  ]
};
