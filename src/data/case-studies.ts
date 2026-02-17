import type { CaseStudy } from "../types/case-study";

export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-1",
    title: "AI Evaluation Framework for Enterprise Product",
    company: "Company Name", // Replace with actual
    role: "Lead Content Designer",
    timeline: "2024 · 6 months",
    shortDescription: "Built a comprehensive evaluation framework to measure AI output quality, reduce hallucinations, and establish governance processes for a customer-facing AI assistant.",
    tags: ["AI/ML", "Evaluation", "Enterprise", "Governance"],
    featured: true,

    problem: {
      description: "An enterprise AI assistant was shipping inconsistent responses with occasional hallucinations, eroding customer trust. No systematic evaluation process existed, and the team lacked visibility into AI performance across use cases.",
      constraints: [
        "Tight launch timeline (6 weeks to production)",
        "Cross-functional stakeholders with competing priorities",
        "Limited ML/data science resources on the team"
      ]
    },

    roleScope: {
      role: "Lead Content Designer & AI Evaluation Lead",
      responsibilities: [
        "Designed evaluation rubrics and test sets",
        "Established red-teaming protocols",
        "Led cross-functional workshops to define quality thresholds",
        "Partnered with eng to implement automated testing"
      ],
      team: "Design (2), Engineering (3), Product (1), Data Science (1)"
    },

    approach: {
      keyDecisions: [
        "Prioritized human-in-the-loop evaluation over fully automated metrics to capture nuance",
        "Built test sets from real customer queries, not synthetic data",
        "Created a 5-point rubric covering accuracy, tone, safety, and helpfulness",
        "Implemented a weekly review cadence with cross-functional stakeholders"
      ],
      process: "Started with desk research on AI evaluation best practices, then conducted stakeholder interviews to understand quality requirements. Built an initial test set of 100 queries, ran baseline evaluations, and iterated on rubrics with the team. Established a continuous evaluation loop with automated alerts for quality regressions."
    },

    outcomes: {
      metrics: [
        { label: "Hallucination rate", value: "↓ 68%" },
        { label: "Customer satisfaction", value: "↑ 24%" },
        { label: "Review cycle time", value: "↓ 40%" }
      ],
      evidence: [
        "Test set and rubrics adopted as company standard for AI products",
        "Framework referenced in 3 follow-on AI projects",
        "Presented approach at internal design summit"
      ]
    },

    artifacts: [
      {
        type: "framework",
        url: "/images/case-studies/project-1/evaluation-rubric.png",
        caption: "5-point evaluation rubric covering accuracy, tone, safety, and helpfulness"
      },
      {
        type: "document",
        url: "/images/case-studies/project-1/test-set-example.png",
        caption: "Sample test set with edge cases and expected behaviors"
      }
    ],

    learnings: {
      whatWorked: [
        "Involving eng early in rubric design ensured automated testing was feasible",
        "Real customer queries in test sets surfaced edge cases synthetic data missed",
        "Weekly review cadence kept quality top-of-mind for the team"
      ],
      whatToImprove: [
        "Earlier alignment on quality thresholds would have reduced rework",
        "More investment in tooling for faster iteration on test sets",
        "Better documentation for handoff to other teams"
      ]
    }
  },

  {
    slug: "ovo-quote-switch",
    title: "Growth Content Design – OVO Quote & Switch",
    company: "OVO Energy",
    role: "Senior UX Content Designer",
    timeline: "2022 · 6 months",
    shortDescription: "Redesigned quote & switch journey to increase conversion from 7% to 14.6% (108% uplift) through strategic content design and experimentation.",
    tags: ["Growth", "Conversion", "A/B Testing", "B2C"],
    featured: true,

    problem: {
      description: "OVO Energy's quote and switch journey was underperforming against industry benchmarks. Users were abandoning at the tariff comparison page—the critical decision point where they chose between energy plans.",
      constraints: [
        "Marketing vs. transparency tension",
        "Legal vs. clarity requirements",
        "Competing stakeholder objectives"
      ]
    },

    roleScope: {
      role: "Senior UX Content Designer",
      responsibilities: [
        "Led content hierarchy redesign for tariff comparison",
        "Designed pricing clarity improvements",
        "Created trust-building microcopy patterns",
        "Ran structured A/B testing program"
      ],
      team: "Design (2), Engineering (3), Product (1), Marketing (1), Legal (1)"
    },

    approach: {
      keyDecisions: [
        "Restructured comparison page to surface decision-critical information first",
        "Changed savings presentation from percentages to absolute costs",
        "Collapsed legal disclaimers to reduce cognitive load",
        "Ran sequential A/B tests to validate each change"
      ],
      process: "Mapped full quote-to-switch journey with drop-off data and user research. Identified tariff comparison as highest-impact intervention point. Redesigned content hierarchy, pricing clarity, and microcopy through systematic experimentation."
    },

    outcomes: {
      metrics: [
        { label: "Conversion rate", value: "7% → 14.6%" },
        { label: "Conversion uplift", value: "+108%" },
        { label: "Abandonment reduction", value: "↓ 42%" }
      ],
      evidence: [
        "Patterns adopted in EV charging and Boiler Cover journeys",
        "Became internal case study for growth content design",
        "Review cycles shortened from 5 rounds to 2 rounds"
      ]
    },

    artifacts: [
      {
        type: "image",
        url: "/images/case-studies/ovo/journey-map.png",
        caption: "Journey map showing drop-off points across quote & switch funnel"
      },
      {
        type: "image",
        url: "/images/case-studies/ovo/before-after.png",
        caption: "Before/After comparison of tariff comparison page"
      }
    ],

    learnings: {
      whatWorked: [
        "Experimentation approach shifted stakeholder conversations to data-driven",
        "Clearer pricing outperformed marketing hype in conversion tests",
        "Progressive disclosure reduced cognitive load without hiding critical info"
      ],
      whatToImprove: [
        "Earlier stakeholder alignment workshops to surface tensions",
        "Better tooling for rapid prototyping to speed iteration",
        "Document patterns sooner for systematic reuse"
      ]
    }
  }
];

export const featuredCaseStudies = caseStudies.filter(cs => cs.featured);
