import { ItServicePage, itServiceMetadata } from "@/components/sections/it-services/ItServicePage";
import { networkCabling } from "@/content/it-services";

export const metadata = itServiceMetadata(networkCabling);

export default function Page() {
  return <ItServicePage page={networkCabling} />;
}
