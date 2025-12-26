import { ProfileTab, ProfileTabItem } from "@/components/common/ProfileTab";
import { pageTitles } from "@/components/constants/PageTitles";
import MyProjectsSection from "@/components/my-projects/MyProjectsSection";
import BusinessProfile from "@/components/profile/BusinessProfile";
import Settings from "@/components/settings/Settings";
import { createMetadata } from "@/lib/metadata/metadataHelper";
export const metadata = createMetadata(pageTitles.myProfilePageTitle);
function page() {
  const profileTabs: ProfileTabItem[] = [
    {
      id: "Basic information",
      label: "Basic Information",
      component: <BusinessProfile />,
    },
    {
      id : "My projects",
      label : "My Projects",
      component: <MyProjectsSection/>
    },
    {
      id : "Settings",
      label : "Settings",
      component: <Settings/>
    }
  ];
  return (
    <div className="h-full">
      <ProfileTab
        items={profileTabs}
        defaultActiveId="Basic information"
      />
    </div>
  );
}

export default page;
