import { createMetadata } from "@/lib/metadata/metadataHelper";
import { pageTitles } from "@/components/constants/PageTitles";

export const metadata = createMetadata(pageTitles.myOffersPageTitle);
export default function Page() {
  return <div>Professional-My offers Section</div>;
}
