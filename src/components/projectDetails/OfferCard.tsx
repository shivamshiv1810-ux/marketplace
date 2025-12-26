import Image from "next/image";
import userIcon from "@/assets/images/project-detail-section-user-image.png";
import { StarIcon } from "@/assets/icons/CommonIcons";
import BaseButton from "../base/BaseButton";
import { getTranslationSync } from "@/i18n/i18n";
import Link from "next/link";
import { routePath } from "../constants/RoutePath";

function OfferCard() {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  const offersData = [
    {
      id: 1,
      vendor: {
        id: 1,
        name: "Nordic Carpentry AS",
        rating: 4.8,
        reviews: 32,
        avatar: userIcon,
      },
      offerPrice: "$42000",
      timeline: "2 weeks",
      description:
        "We have 15 years of experience in kitchen renovations. Can start immediately.",
    },
    {
      id: 2,
      vendor: {
        id: 2,
        name: "Oslo Renovators",
        rating: 4.6,
        reviews: 18,
        avatar: userIcon,
      },
      offerPrice: "$39800",
      timeline: "3 weeks",
      description: "Specialized in modern kitchens with premium materials.",
    },
    {
      id: 3,
      vendor: {
        id: 3,
        name: "Scandi Builders",
        rating: 4.9,
        reviews: 41,
        avatar: userIcon,
      },
      offerPrice: "$45000",
      timeline: "2 weeks",
      description: "High-end craftsmanship with quick delivery.",
    },
  ];
  return (
    <div className="bg-white border rounded-[16px] shadow-sm">
      <div className="text-textLg border-0 border-b border-solid px-[20px] py-[18px] border-softGray border-opacity-50 xl:leading-[100%] xl:tracking-[0px]">
        {t("projectDetailsPageConstants.receivedOfferTitle")}
      </div>
      <div className="p-[20px] flex flex-col gap-[10px]">
        {offersData?.map((offer) => (
          <div
            key={offer.id}
            className="border-solid border-2 border-lightGrayAlpha rounded-[8px] bg-white flex flex-col"
          >
            <div className="flex items-center justify-between flex-wrap gap-4 border-0 border-solid border-b border-graySoft/50 p-[16px]">
              <div className="flex gap-[8px] items-center">
                <Link href={`${routePath.businessProfileBase}/${offer.vendor.id}`}>
                  <Image
                    src={offer.vendor.avatar}
                    alt={t(
                      "projectDetailsPageConstants.projectDetailsUserIconAlt"
                    )}
                    className="h-12 w-12 cursor-pointer"
                  />
                </Link>

                <div>
                  <p className="text-obsidianBlack text-textMd xl:leading-[100%] xl:tracking-[0px]">
                    {offer?.vendor?.name}
                  </p>
                  <div className="flex gap-[5px] items-center">
                    <StarIcon className="h-4 w-4 mb-[1px]" />
                    <p className="text-textSm text-deepTeal xl:leading-[100%] xl:tracking-[0px]">
                      {offer?.vendor?.rating} ({offer?.vendor?.reviews}{" "}
                      {t("projectDetailsPageConstants.reviewsTitle")})
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-[10px] flex-wrap">
                <BaseButton
                  className="bg-deepTeal focus:ring-0 border-0 text-white rounded-[8px] px-[34px] py-[10px] text-textSm xl:leading-[100%] xl:tracking-[0px]"
                  label={t(
                    "projectDetailsPageConstants.acceptOfferButtonTitle"
                  )}
                />
                <BaseButton
                  className="bg-deepTeal/0 border focus:ring-0 border-deepTeal border-opacity-10 text-obsidianBlack px-[34px] py-[10px] rounded-[8px] text-textSm xl:leading-[100%] xl:tracking-[0px]"
                  label={t("projectDetailsPageConstants.chatButtonTitle")}
                />
              </div>
            </div>

            <div className="p-[16px]">
              <div className="flex gap-[12px] xxs:gap-[80px] sm:gap-[150px] lg:gap-[100px] xl:gap-[373px] mb-[30px]">
                <div>
                  <p className="text-textSm text-obsidianBlack mb-[1px] text-opacity-40 xl:leading-[100%] xl:tracking-[0px]">
                    {t("projectDetailsPageConstants.offerPrice")}
                  </p>
                  <p className="text-obsidianBlack text-textMd xl:leading-[100%] xl:tracking-[0px]">
                    {offer?.offerPrice}
                  </p>
                </div>

                <div>
                  <p className="text-textSm text-obsidianBlack text-opacity-40 xl:leading-[100%] xl:tracking-[0px] mb-[1px]">
                    {t("projectDetailsPageConstants.timeLine")}
                  </p>
                  <p className="text-obsidianBlack text-textMd xl:leading-[100%] xl:tracking-[0px]">
                    {offer?.timeline}
                  </p>
                </div>
              </div>

              <p className="text-obsidianBlack text-textMd xl:leading-[100%] xl:tracking-[0px]">
                {offer?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OfferCard;
