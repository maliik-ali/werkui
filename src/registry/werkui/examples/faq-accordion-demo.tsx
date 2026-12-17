import { FaqAccordion } from "@/registry/werkui/faq-accordion";

export default function FaqAccordionDemo() {
  return (
    <FaqAccordion
      className="max-w-2xl"
      defaultOpen={0}
      items={[
        { question: "Is there a free trial?", answer: "Yes, every plan starts with 14 days free. No card needed." },
        { question: "Can I change my plan later?", answer: "Any time. Changes apply from the next billing period." },
        { question: "How does billing work?", answer: "Plans are billed monthly or yearly per workspace, not per seat." },
      ]}
    />
  );
}
