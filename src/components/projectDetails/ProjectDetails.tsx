import {
  EditProjectIcon,
  ProjectStatusIcon,
} from "@/assets/icons/CommonIcons";
import BaseButton from "@/components/base/BaseButton";
import OfferCard from "@/components/projectDetails/OfferCard";
import ProjectInfoCard from "@/components/projectDetails/ProjectInfoCard";
import { getTranslationSync } from "@/i18n/i18n";

export default function ProjectDetail() {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  const projectDetailsData = {
    id: "1",
    title: "Kitchen Renovation",
    category: "Carpenter",
    description:
      "Need a complete kitchen renovation including cabinet installation, countertop fitting, and backsplash work. The kitchen is approximately 15 square meters.",
  };
  const projectStatusData = [
    {
      id: 1,
      title: "Project Posted",
      date: "01 Dec 2025",
      isCompleted: true,
    },
    {
      id: 2,
      title: "Offer Accepted",
      date: null,
      isCompleted: false,
    },
    {
      id: 3,
      title: "Project Completed",
      date: null,
      isCompleted: false,
    }
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-[16px] w-full">
      <div className="w-full xl:w-[75%] lg:w-[60%] space-y-4">
        <div className="border rounded-2xl bg-white shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start pl-[20px] pr-[16px] py-[18px] border-0 border-solid border-b border-graySoft/40">
            <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-3">
              <div className="text-textLg text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
                {projectDetailsData?.title}
              </div>

              <div className="bg-vividBlue bg-opacity-15 text-vividBlue px-3 py-1 rounded-[14px] text-textSm w-fit xl:leading-[100%] xl:tracking-[0px]">
                {projectDetailsData?.category}
              </div>
            </div>
            <BaseButton
              className="flex items-center justify-center bg-deepTeal text-white pl-[10px] pr-[14px] py-[6px] rounded-lg text-textSm xl:leading-[100%] xl:tracking-[0px] border-0 focus:ring-0"
              startIcon={<EditProjectIcon />}
              label={t("projectDetailsPageConstants.editButtonTitle")}
            />
          </div>
          <div className="px-4 sm:px-[30px] pt-[24px]">
            <div className="text-obsidianBlack text-opacity-40 text-textSm xl:leading-[100%] xl:tracking-[0px]">
              {t("projectDetailsPageConstants.descriptionTitle")}
            </div>

            <p className="text-obsidianBlack mt-[1px] xl:leading-[100%] xl:tracking-[0px] font-light text-textMd">
              {projectDetailsData?.description}
            </p>
          </div>
          <ProjectInfoCard />
        </div>
        <OfferCard />
      </div>
      <div className="w-full xl:w-[25%] lg:w-[40%] flex-shrink-0">
        <div className="bg-white rounded-[16px] shadow-sm">
          <div className="text-obsidianBlack text-textLg py-[18px] border-0 border-solid border-b border-graySoft border-opacity-40 px-[20px] xl:leading-[100%] xl:tracking-[0px]">
            {t("projectDetailsPageConstants.statusCardProjectStatus")}
          </div>

          <ul className="space-y-[24px] p-5">
            {projectStatusData?.map((status, index) => (
              <li
                key={status.id}
                className="relative flex items-start gap-[10px]"
              >
                {index !== projectStatusData?.length - 1 && (
                  <span className="absolute left-[18px] top-5 h-[50px] w-[3px] bg-lightGrayAlpha"></span>
                )}

                <div
                  className={`h-10 w-10 flex items-center justify-center rounded-[28px] z-10
          ${
            status?.isCompleted ? "bg-deepTeal text-white" : "bg-lightGrayAlpha"
          }`}
                >
                  <ProjectStatusIcon
                    stroke={status.isCompleted ? "white" : "#181818"}
                  />
                </div>

                <div>
                  <div className="text-textMd mb-[1px] text-obsidianBlack">{status?.title}</div>
                  <div className="text-obsidianBlack text-textSm text-opacity-40">
                    {status.date ?? "Pending"}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="bg-white rounded-[16px] shadow-sm pb-[21px]">
            <div className=" text-obsidianBlack text-textLg pt-[24px] px-[20px] mb-[20px] border-0 border-solid border-t border-graySoft border-opacity-40 xl:leading-[100%] xl:tracking-[0px]">
              {t("projectDetailsPageConstants.statusCardProjectAction")}
            </div>

            <div className="px-5 flex flex-col gap-[10px]">
              <BaseButton
                className="bg-deepTeal font-medium w-full text-white rounded-[8px] py-[10px] text-textSm focus:ring-0 border-0 xl:leading-[100%] xl:tracking-[0px]"
                label={t(
                  "projectDetailsPageConstants.statusCardButtonCompletedText"
                )}
              />
              <BaseButton
                className="bg-deepTeal bg-opacity-0 font-medium border border-deepTeal border-opacity-10 text-black w-full py-[10px] rounded-lg text-textSm focus:ring-0 xl:leading-[100%] xl:tracking-[0px]"
                label={t(
                  "projectDetailsPageConstants.statusCardButtonContactProfessionalText"
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
