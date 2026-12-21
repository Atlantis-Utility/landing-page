import { NetworkSecurityPage } from "@/components/sections/it-services/NetworkSecurityPage";
import { itServiceMetadata } from "@/components/sections/it-services/shared";
import { networkSecurity } from "@/content/it-services";

export const metadata = itServiceMetadata(networkSecurity);

export default function Page() {
  return <NetworkSecurityPage />;
}
