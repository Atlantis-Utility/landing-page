import { managedIt } from "./managed-it";
import { networkCabling } from "./network-cabling";
import { networkSecurity } from "./network-security";

export type { ItServicePage } from "./types";

export const itServicePages = [managedIt, networkSecurity, networkCabling];

export { managedIt, networkCabling, networkSecurity };
