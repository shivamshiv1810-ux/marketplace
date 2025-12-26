import { createMetadata } from "@/lib/metadata/metadataHelper";
import { pageTitles } from "@/components/constants/PageTitles";

export const metadata = createMetadata(pageTitles.dashboardPageTitle);
export default function Page() {
  return <div>Customer-Dashboard Section</div>;
}
