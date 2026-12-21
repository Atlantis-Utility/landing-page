import { managedIt } from "./managed-it";
import { networkCabling } from "./network-cabling";
import { networkSecurity } from "./network-security";

export type { Item, ItServiceBase, SplitHeading } from "./types";

export const itServicePages = [managedIt, networkSecurity, networkCabling];

export { managedIt, networkCabling, networkSecurity };
