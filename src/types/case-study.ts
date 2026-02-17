export interface CaseStudy {
  slug: string;
  title: string;
  company: string;
  role: string;
  timeline: string;
  thumbnail?: string;
  shortDescription: string;
  tags: string[];
  featured: boolean;

  // Case study content sections
  problem: {
    description: string;
    constraints: string[];
  };
  roleScope: {
    role: string;
    responsibilities: string[];
    team: string;
  };
  approach: {
    keyDecisions: string[];
    process: string;
  };
  outcomes: {
    metrics?: { label: string; value: string }[];
    evidence: string[];
  };
  artifacts?: {
    type: string; // 'image' | 'document' | 'framework'
    url: string;
    caption: string;
  }[];
  learnings: {
    whatWorked: string[];
    whatToImprove: string[];
  };
}
