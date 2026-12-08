import { ItServicePage, itServiceMetadata } from "@/components/sections/it-services/ItServicePage";
import { managedIt } from "@/content/it-services";

export const metadata = itServiceMetadata(managedIt);

export default function Page() {
  return <ItServicePage page={managedIt} />;
}
