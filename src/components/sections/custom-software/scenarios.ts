// Everyday jobs a small business still does by hand, and how an automation we
// build could handle each one. Examples, not past projects: people, companies
// and amounts are made up, and there are no claims about time or money saved.
// Every example keeps a person on the step that needs judgement.

export type ScenarioKey = "quotes" | "cancellations" | "paperwork" | "payments" | "jobnotes" | "report";

export type Step = { when: string; text: string; person?: boolean };

export type Scenario = {
  key: ScenarioKey;
  title: string;
  fits: string;
  problem: string;
  steps: Step[];
  /** What it means for the business. Describes how it works; never a promise or a number. */
  outcome: string;
  result: string;
};

export const scenarios: Scenario[] = [
  {
    key: "quotes",
    title: "Quotes that wait until morning",
    fits: "Cleaning, landscaping, contractors",
    problem: "A customer asks for a quote at 9 PM. You’re off the clock, so it sits overnight, and they may already be asking someone else.",
    steps: [
      { when: "9:40 PM", text: "Alder Law Office fills in the quote form on your website, asking for weekly cleaning." },
      { when: "9:41 PM", text: "The AI reads the form and works out the price from your price list: $615 a month." },
      { when: "9:42 PM", text: "It saves a draft quote for you and emails the customer to say it’s on the way." },
      { when: "8:05 AM", text: "You check the draft, add your evening rate and press send.", person: true },
    ],
    outcome: "You start the day with a quote to check, not a blank page.",
    result: "A quote ready to check",
  },
  {
    key: "cancellations",
    title: "Cancellations that leave gaps",
    fits: "Dental, medical, salons",
    problem: "A patient cancels for tomorrow. Now your front desk is calling down the waitlist while people stand at the counter.",
    steps: [
      { when: "10:12 AM", text: "T. Nguyen cancels a cleaning booked for 2:00 PM tomorrow." },
      { when: "10:13 AM", text: "The AI texts three waitlist patients who also need a cleaning: “2:00 PM tomorrow is open. Reply YES to take it.”" },
      { when: "10:31 AM", text: "L. Morgan replies YES first. The AI books the slot and tells the other two it’s been filled." },
      { when: "10:32 AM", text: "The front desk sees the new booking. If nobody replies, they get a reminder to call.", person: true },
    ],
    outcome: "The open slot gets offered right away, and your front desk can stay with the patients in front of them.",
    result: "Open slot offered and booked",
  },
  {
    key: "paperwork",
    title: "Paperwork you have to chase",
    fits: "Accounting, insurance, property management",
    problem: "You can’t start until the last document arrives, so someone spends the week sending “just checking in” emails.",
    steps: [
      { when: "Day 1", text: "Brightwater Bakery signs up. The AI emails them a list of the four documents you need." },
      { when: "Day 2", text: "Three are in. The AI checks that each is the right document and files it under the client’s name." },
      { when: "Day 4", text: "The engagement letter is still missing, so the AI sends a reminder for that one document." },
      { when: "Day 5", text: "The signed letter arrives. Your accountant is told the file is complete and starts work.", person: true },
    ],
    outcome: "Clients see exactly what’s missing, and your team isn’t the one chasing it.",
    result: "A complete client file",
  },
  {
    key: "payments",
    title: "Invoices that go unpaid",
    fits: "Any business that bills customers",
    problem: "The work is done, but the money isn’t in. Asking for it is awkward, so it keeps slipping to next week.",
    steps: [
      { when: "Due date", text: "Corner Print Shop’s $760 invoice is due today, and no payment has come in." },
      { when: "3 days late", text: "The AI emails a polite reminder with the invoice attached." },
      { when: "10 days late", text: "Still unpaid, so the AI sends a second reminder. If they had paid, the reminders would stop." },
      { when: "21 days late", text: "You get the full history of what was sent, and decide whether to call them.", person: true },
    ],
    outcome: "Reminders go out on schedule, and you step in when it’s time for a real conversation.",
    result: "Follow-ups on schedule",
  },
  {
    key: "jobnotes",
    title: "Job notes nobody can read",
    fits: "HVAC, plumbing, electrical, repairs",
    problem: "The repair is finished, but the bill can’t go out until someone works out what was scribbled in the van.",
    steps: [
      { when: "3:20 PM", text: "Your technician finishes a repair and records a 20-second voice note on their phone." },
      { when: "3:21 PM", text: "The AI turns the recording into a work order with the parts used and hours worked." },
      { when: "3:22 PM", text: "The technician said the filter needs replacing, so the AI adds a return visit for next week." },
      { when: "4:00 PM", text: "The office checks the work order and sends the customer’s bill.", person: true },
    ],
    outcome: "The office gets a clear work order to check and bill, without the guesswork.",
    result: "A finished work order",
  },
  {
    key: "report",
    title: "Monday reports built by hand",
    fits: "Owners and managers",
    problem: "The week starts with copying numbers out of three systems, and the meeting starts before the report is ready.",
    steps: [
      { when: "Mon 6:00 AM", text: "The AI collects last week’s completed jobs, open quotes and schedule changes from your systems." },
      { when: "Mon 6:05 AM", text: "It puts them into the one-page report you use every week." },
      { when: "Mon 6:06 AM", text: "It adds a note on what stands out: Wednesday was slow because two jobs moved to Thursday." },
      { when: "Mon 8:00 AM", text: "You open the report before the meeting and follow up on the four open quotes.", person: true },
    ],
    outcome: "You walk into the meeting with the report in hand, ready to talk about what to do next.",
    result: "Monday’s report, already done",
  },
];
