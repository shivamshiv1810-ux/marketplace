import { pageTitles } from "@/components/constants/PageTitles";
import MyProjectsSection from "@/components/my-projects/MyProjectsSection";
import { createMetadata } from "@/lib/metadata/metadataHelper";
export const metadata = createMetadata(pageTitles.myProjectsPageTitle);
function page() {
  return <MyProjectsSection/>;
}

export default page;
