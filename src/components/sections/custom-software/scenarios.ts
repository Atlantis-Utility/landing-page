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
  byHand: string;
  steps: Step[];
  result: string;
};

export const scenarios: Scenario[] = [
  {
    key: "quotes",
    title: "Replying to quote requests",
    fits: "Cleaning, landscaping, contractors",
    byHand: "Requests come in after hours. The next day, someone reads each one, looks up prices and types out a quote.",
    steps: [
      { when: "9:40 PM", text: "Alder Law Office fills in the quote form on your website, asking for weekly cleaning." },
      { when: "9:41 PM", text: "The AI reads the form and works out the price from your price list: $615 a month." },
      { when: "9:42 PM", text: "It saves a draft quote for you and emails the customer to say it’s on the way." },
      { when: "8:05 AM", text: "You check the draft, add your evening rate and press send.", person: true },
    ],
    result: "A quote ready to check",
  },
  {
    key: "cancellations",
    title: "Filling cancelled appointments",
    fits: "Dental, medical, salons",
    byHand: "When a patient cancels, the front desk phones people on the waitlist one by one until someone can take the slot.",
    steps: [
      { when: "10:12 AM", text: "T. Nguyen cancels a cleaning booked for 2:00 PM tomorrow." },
      { when: "10:13 AM", text: "The AI texts three waitlist patients who also need a cleaning: “2:00 PM tomorrow is open. Reply YES to take it.”" },
      { when: "10:31 AM", text: "L. Morgan replies YES first. The AI books the slot and tells the other two it’s been filled." },
      { when: "10:32 AM", text: "The front desk sees the new booking. If nobody replies, they get a reminder to call.", person: true },
    ],
    result: "Tomorrow’s schedule, full again",
  },
  {
    key: "paperwork",
    title: "Chasing missing paperwork",
    fits: "Accounting, insurance, property management",
    byHand: "Someone keeps a list of which client still owes which document, and keeps sending the same reminder email.",
    steps: [
      { when: "Day 1", text: "Brightwater Bakery signs up. The AI emails them a list of the four documents you need." },
      { when: "Day 2", text: "Three are in. The AI checks that each is the right document and files it under the client’s name." },
      { when: "Day 4", text: "The engagement letter is still missing, so the AI sends a reminder for that one document." },
      { when: "Day 5", text: "The signed letter arrives. Your accountant is told the file is complete and starts work.", person: true },
    ],
    result: "A complete client file",
  },
  {
    key: "payments",
    title: "Following up on unpaid invoices",
    fits: "Any business that bills customers",
    byHand: "At month end, someone goes through the unpaid invoices and writes a reminder email for each one.",
    steps: [
      { when: "Due date", text: "Corner Print Shop’s $760 invoice is due today, and no payment has come in." },
      { when: "3 days late", text: "The AI emails a polite reminder with the invoice attached." },
      { when: "10 days late", text: "Still unpaid, so the AI sends a second reminder. If they had paid, the reminders would stop." },
      { when: "21 days late", text: "You get the full history of what was sent, and decide whether to call them.", person: true },
    ],
    result: "Every unpaid invoice, followed up",
  },
  {
    key: "jobnotes",
    title: "Writing up job notes",
    fits: "HVAC, plumbing, electrical, repairs",
    byHand: "Technicians write notes in the van. Later, the office reads the handwriting and types it up for billing.",
    steps: [
      { when: "3:20 PM", text: "Your technician finishes a repair and records a 20-second voice note on their phone." },
      { when: "3:21 PM", text: "The AI turns the recording into a work order with the parts used and hours worked." },
      { when: "3:22 PM", text: "The technician said the filter needs replacing, so the AI adds a return visit for next week." },
      { when: "4:00 PM", text: "The office checks the work order and sends the customer’s bill.", person: true },
    ],
    result: "A finished work order",
  },
  {
    key: "report",
    title: "Putting together the weekly report",
    fits: "Owners and managers",
    byHand: "Every Monday, someone copies numbers from three systems into a spreadsheet before the team meeting.",
    steps: [
      { when: "Mon 6:00 AM", text: "The AI collects last week’s completed jobs, open quotes and schedule changes from your systems." },
      { when: "Mon 6:05 AM", text: "It puts them into the one-page report you use every week." },
      { when: "Mon 6:06 AM", text: "It adds a note on what stands out: Wednesday was slow because two jobs moved to Thursday." },
      { when: "Mon 8:00 AM", text: "You open the report before the meeting and follow up on the four open quotes.", person: true },
    ],
    result: "Monday’s report, already done",
  },
];
