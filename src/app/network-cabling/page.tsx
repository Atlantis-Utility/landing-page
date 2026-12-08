import { NetworkCablingPage } from "@/components/sections/it-services/NetworkCablingPage";
import { itServiceMetadata } from "@/components/sections/it-services/shared";
import { networkCabling } from "@/content/it-services";

export const metadata = itServiceMetadata(networkCabling);

export default function Page() {
  return <NetworkCablingPage />;
}
