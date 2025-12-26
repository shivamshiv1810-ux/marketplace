import { createMetadata } from "@/lib/metadata/metadataHelper";
import { pageTitles } from "@/components/constants/PageTitles";

export const metadata = createMetadata(pageTitles.messagePageTitle);
export default function Page() {
  return <div>Common-Messages Section</div>;
}
