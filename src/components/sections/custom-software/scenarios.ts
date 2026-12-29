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
    byHand: "Requests come in after hours. Someone reads each one the next day, looks up prices and types out a quote.",
    steps: [
      { when: "9:40 PM", text: "A request arrives from your website." },
      { when: "9:41 PM", text: "It picks out the job details and prices them from your price list." },
      { when: "9:42 PM", text: "It writes the quote and thanks the customer for getting in touch." },
      { when: "8:05 AM", text: "You check the quote, change anything you like and send it.", person: true },
    ],
    result: "A quote ready to check",
  },
  {
    key: "cancellations",
    title: "Filling cancelled appointments",
    fits: "Dental, medical, salons",
    byHand: "A patient cancels, and the front desk calls down the waitlist between check-ins, hoping someone picks up.",
    steps: [
      { when: "10:12 AM", text: "A patient cancels tomorrow’s 2:00 PM visit." },
      { when: "10:13 AM", text: "It texts people on the waitlist who need the same length of visit." },
      { when: "10:31 AM", text: "Someone replies yes. It books them in and tells the others the time has gone." },
      { when: "Any time", text: "Your front desk steps in if no one replies.", person: true },
    ],
    result: "Tomorrow’s schedule, full again",
  },
  {
    key: "paperwork",
    title: "Chasing missing paperwork",
    fits: "Accounting, insurance, property management",
    byHand: "Someone keeps a list of who still owes which document, and sends the same reminder again and again.",
    steps: [
      { when: "Day 1", text: "A new client gets one list of what you need and a place to send it." },
      { when: "Day 2", text: "It checks each file as it comes in and names it the way you do." },
      { when: "Day 4", text: "It reminds the client about the missing items only." },
      { when: "Day 5", text: "Everything is in. Your team starts the work.", person: true },
    ],
    result: "A complete client file",
  },
  {
    key: "payments",
    title: "Following up on unpaid invoices",
    fits: "Any business that bills customers",
    byHand: "At month end, someone goes through the unpaid list and writes awkward emails one at a time.",
    steps: [
      { when: "Due date", text: "It checks which invoices are still unpaid." },
      { when: "3 days late", text: "It sends a friendly reminder with the invoice attached." },
      { when: "10 days late", text: "It follows up again, and stops as soon as the payment arrives." },
      { when: "21 days late", text: "It hands the account to you, with everything sent so far.", person: true },
    ],
    result: "Every unpaid invoice, followed up",
  },
  {
    key: "jobnotes",
    title: "Writing up job notes",
    fits: "HVAC, plumbing, electrical, repairs",
    byHand: "Technicians scribble notes in the van. The office works out the handwriting and types it all up for billing.",
    steps: [
      { when: "3:20 PM", text: "Your technician records a voice note after the job." },
      { when: "3:21 PM", text: "It turns the note into a work order with parts and hours." },
      { when: "3:22 PM", text: "It adds the follow-up visit to the calendar." },
      { when: "4:00 PM", text: "The office reviews the work order and bills the job.", person: true },
    ],
    result: "A finished work order",
  },
  {
    key: "report",
    title: "Putting together the weekly report",
    fits: "Owners and managers with more than one system",
    byHand: "Every Monday, someone copies numbers out of three systems into a spreadsheet before the meeting.",
    steps: [
      { when: "Mon 6:00 AM", text: "It collects last week’s jobs, sales and calls from the tools you use." },
      { when: "Mon 6:05 AM", text: "It builds the report in the same layout every week." },
      { when: "Mon 6:06 AM", text: "It points out anything unusual, in plain words." },
      { when: "Mon 8:00 AM", text: "You read it over coffee and decide what to do.", person: true },
    ],
    result: "Monday’s report, already done",
  },
];
