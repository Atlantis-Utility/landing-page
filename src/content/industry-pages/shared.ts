import type { Faq } from "../faq";

// Answers several industries share, worded once.

export const keepNumbersFaq = (question = "Can we keep our current phone numbers?"): Faq => ({
  question,
  answer: "In most cases, yes. We’ll look into it for you before you switch.",
  link: { href: "/number-porting", label: "Learn about number porting" },
});

export const fireAlarmFaq: Faq = {
  question: "Will our fire alarm keep working when the copper line goes?",
  answer:
    "In most cases, yes, through a managed ATA. We confirm it with your alarm company and local fire code before the copper line is cancelled.",
  link: { href: "/pots-line-replacement", label: "Learn about POTS line replacement" },
};

export const comparePlansLink = { href: "/pricing#compare", label: "Compare plans" };
