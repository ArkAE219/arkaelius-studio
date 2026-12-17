export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "timeline",
    question: "How long does a typical project take from kickoff to launch?",
    answer:
      "Focused Launch Sprints typically ship in 3 to 5 weeks. Full SaaS platforms and custom AI applications usually run 6 to 10 weeks depending on scope, integrations, and review cycles. We share a milestone breakdown before any work begins.",
  },
  {
    id: "ownership",
    question: "Do we own the source code and intellectual property?",
    answer:
      "Yes. Upon completion and final payment, you receive full ownership of the custom source code, repository, design assets, and deployment configurations created for your project.",
  },
  {
    id: "ai-practical",
    question: "How do you approach AI features without adding unnecessary complexity?",
    answer:
      "We start with the underlying workflow problem first. Where AI adds measurable value—such as retrieval over company knowledge, document synthesis, triage, or automated routing—we build structured, testable pipelines with clear fallbacks rather than novelty wrappers.",
  },
  {
    id: "existing-codebase",
    question: "Can ArkAelius Studio work within an existing codebase?",
    answer:
      "Yes. We regularly audit, modernize, and extend existing Next.js, React, TypeScript, and Node.js applications—preserving working systems while improving architecture, design quality, and performance.",
  },
  {
    id: "pricing-structure",
    question: "How does pricing and payment work?",
    answer:
      "Every engagement is scoped transparently based on deliverables and engineering complexity. Most projects use milestone-based billing tied to clear stages—discovery & design, core build, and production launch.",
  },
  {
    id: "post-launch",
    question: "What happens after the website or application launches?",
    answer:
      "We provide handover documentation, environment setup guidance, and a post-launch stabilization window. Teams that want continuous feature iteration or maintenance can transition into a flexible ongoing support arrangement.",
  },
];
