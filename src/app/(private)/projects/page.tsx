import { pageTitles } from "@/components/constants/PageTitles";
import ProjectsFilterSection from "@/components/project/ProjectsFilterSection";
import BrowseProjectsSection from "@/components/project/BrowseProjectsSection";
import BrowseProjectsRightSideSection from "@/components/project/BrowseProjectsRightSideSection";
import { createMetadata } from "@/lib/metadata/metadataHelper";

export const metadata = createMetadata(pageTitles.projectPageTitle);
export default function Page() {
  return (
    <div className="flex flex-col gap-[16px]">
      <div className="flex flex-col md:flex-row gap-[16px] items-start">
        <div className="w-full md:w-[280px] lg:w-[280px] flex-shrink-0">
          <ProjectsFilterSection />
        </div>
        <div className="flex-1 min-w-0 w-full">
          <BrowseProjectsSection />
        </div>
        <div className="hidden xl:block w-[280px] flex-shrink-0">
          <BrowseProjectsRightSideSection />
        </div>
      </div>
      <div className="w-full md:w-full xl:hidden">
        <BrowseProjectsRightSideSection />
      </div>
    </div>
  );
}
