import type { Faq } from "../faq";

// Answers several industries share, worded once.

export const keepNumbersFaq = (question = "Can we keep our current phone numbers?"): Faq => ({
  question,
  answer: "It depends on the number and your current carrier. We check each number before you switch and tell you which ones can move.",
  link: { href: "/number-porting", label: "Learn about number porting" },
});

export const fireAlarmFaq: Faq = {
  question: "Will our fire alarm keep working when the copper line goes?",
  answer:
    "It depends on your alarm panel and your local fire authority. Before any copper line is cancelled, we help identify what’s connected to it so you can confirm the right replacement with your alarm company.",
  link: { href: "/pots-line-replacement", label: "Learn about POTS line replacement" },
};

export const comparePlansLink = { href: "/pricing#compare", label: "Compare plans" };
