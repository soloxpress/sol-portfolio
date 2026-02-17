// Types for structured knowledge base (chatbot Phase 2)

export interface KnowledgeProfile {
  name: string;
  role: string;
  positioning: string;
  experience: {
    years: number;
    domains: string[];
    capabilities: string[];
  };
  contact: {
    email?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface KnowledgeCaseStudy {
  slug: string;
  title: string;
  summary: string;
  facts: {
    question: string;
    answer: string;
  }[];
  keyOutcomes: string[];
}

export interface KnowledgeAIPractice {
  framework: {
    principles: string[];
    approach: string;
  };
  evaluation: {
    methods: string[];
    tools: string[];
  };
  workflows: {
    name: string;
    description: string;
  }[];
  governance: {
    considerations: string[];
  };
}

export interface GuardrailConfig {
  allowedTopics: string[];
  forbiddenTopics: string[];
  fallbackResponses: {
    outOfScope: string;
    noData: string;
    clarification: string;
  };
}
