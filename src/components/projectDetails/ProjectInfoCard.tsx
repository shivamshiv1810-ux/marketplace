import {
  DollarIcon,
  ImagesAttachedIcon,
  LocationIcon,
} from "@/assets/icons/CommonIcons";
import BaseButton from "../base/BaseButton";
import { getTranslationSync } from "@/i18n/i18n";

function ProjectInfoCard() {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  const infoCardsData = [
    {
      id: "location",
      title: t("projectDetailsPageConstants.infoCardlocationTitle"),
      value: "123 Main Street, Oslo",
      icon: LocationIcon,
    },
    {
      id: "images",
      title: t("projectDetailsPageConstants.infoCardimagesAttached"),
      value: "4 Images",
      icon: ImagesAttachedIcon,
      action: {
        label: t("projectDetailsPageConstants.infoCardViewButtonText"),
      },
    },
    {
      id: "contact",
      title: t("projectDetailsPageConstants.infoCardContactTitle"),
      value: "John Deo",
      icon: DollarIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[26px] px-[20px] py-[30px]">
      {infoCardsData?.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card?.id}
            className="border bg-mintUltraLight rounded-[8px] p-[12px] flex gap-[8px] justify-center items-center"
          >
            <div className="bg-white border rounded-md h-[46px] w-[46px] flex items-center justify-center shrink-0">
              <div className="p-[13px]">
                <Icon />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-textSm text-obsidianBlack text-opacity-40 xl:leading-[100%] xl:tracking-[0px]">
                {card?.title}
              </p>
              <div className="flex items-center justify-between mt-[1px] flex-wrap gap-1">
                <p className="text-textMd text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">{card.value}</p>
                {card?.action && (
                  <BaseButton
                    label={card?.action?.label}
                    className="bg-deepTeal bg-opacity-15 text-mini xl:leading-[100%] xl:tracking-[0px] rounded-[5px] text-deepTeal border-0 py-[4px] px-[9px]"
                  />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProjectInfoCard;
