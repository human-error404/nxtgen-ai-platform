export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "How long does it take to connect my first data source?",
    answer:
      "Most teams have a working pipeline within 15 minutes. Pick a connector, authenticate, and choose a destination — no infrastructure to provision.",
  },
  {
    id: "faq-2",
    question: "Can I switch between monthly and annual billing later?",
    answer:
      "Yes. You can switch billing cycles at any time from your account settings, and the change takes effect on your next billing date.",
  },
  {
    id: "faq-3",
    question: "Do you support on-premise or private cloud deployments?",
    answer:
      "Enterprise plans include dedicated infrastructure options, including VPC-isolated deployments. Talk to sales to scope your setup.",
  },
  {
    id: "faq-4",
    question: "What happens if I exceed my plan's row limit?",
    answer:
      "We notify you well before you hit the ceiling. You can upgrade instantly, or finish the billing cycle at a metered overage rate — never a hard stop.",
  },
  {
    id: "faq-5",
    question: "Is there a free trial, and does it require a credit card?",
    answer:
      "Starter and Pro both include a 14-day free trial with full feature access. No card required to begin.",
  },
];
