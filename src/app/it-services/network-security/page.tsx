import { ItServicePage, itServiceMetadata } from "@/components/sections/it-services/ItServicePage";
import { networkSecurity } from "@/content/it-services";

export const metadata = itServiceMetadata(networkSecurity);

export default function Page() {
  return <ItServicePage page={networkSecurity} />;
}
