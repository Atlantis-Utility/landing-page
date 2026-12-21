import { ManagedItPage } from "@/components/sections/it-services/ManagedItPage";
import { itServiceMetadata } from "@/components/sections/it-services/shared";
import { managedIt } from "@/content/it-services";

export const metadata = itServiceMetadata(managedIt);

export default function Page() {
  return <ManagedItPage />;
}
