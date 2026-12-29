import { CalendarCheck, ChartBar, CurrencyDollar, Files, FileText, Wrench } from "@phosphor-icons/react/ssr";
import type { ScenarioKey } from "./scenarios";

// One icon per everyday job, shared by the job picker and the app preview.
export const jobIcons: Record<ScenarioKey, typeof FileText> = {
  quotes: FileText,
  cancellations: CalendarCheck,
  paperwork: Files,
  payments: CurrencyDollar,
  jobnotes: Wrench,
  report: ChartBar,
};
