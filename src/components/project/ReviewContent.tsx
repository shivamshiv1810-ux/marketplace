"use client";

import { StarIcon } from "@/assets/icons/CommonIcons";
import StarRating from "@/components/common/StarRating";
import BaseProgressBar from "@/components/base/BaseProgressBar";
import { getTranslationSync } from "@/i18n/i18n";

export interface Review {
  id: number;
  rating: number;
  tag: string;
  text: string;
  name: string;
  date: string;
}

export interface RatingBreakdown {
  stars: number;
  count: number;
  percentage: number;
}

interface ReviewContentProps {
  reviews?: Review[];
  ratingBreakdown?: RatingBreakdown[];
  averageRating?: number;
  totalReviews?: number;
}

const ReviewContent = ({
  reviews = [
    {
      id: 1,
      rating: 5,
      tag: "Gulvinstallasjon",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      name: "Emma Johnson",
      date: "15. nov. 2025",
    },
    {
      id: 2,
      rating: 3,
      tag: "Gulvinstallasjon",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      name: "Michael Smith",
      date: "10. nov. 2025",
    },
    {
      id: 3,
      rating: 5,
      tag: "Gulvinstallasjon",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      name: "Sarah Williams",
      date: "5. nov. 2025",
    },
  ],
  ratingBreakdown = [
    { stars: 5, count: 20, percentage: 62.5 },
    { stars: 4, count: 8, percentage: 25 },
    { stars: 3, count: 3, percentage: 9.4 },
    { stars: 2, count: 1, percentage: 3.1 },
    { stars: 1, count: 0, percentage: 0 },
  ],
  averageRating = 4.8,
  totalReviews = 32,
}: ReviewContentProps) => {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
      <div className="lg:col-span-2 space-y-[10px] order-2 lg:order-1">
        {reviews?.map((review) => (
          <div
            key={review?.id}
            className="bg-white border-[2px] border-solid border-offWhite rounded-[16px] p-[10px] sm:p-[20px]"
          >
            <div className="flex items-center gap-[14px]">
              <StarRating rating={review?.rating} starClassName="w-5 h-5" />
              <span className="text-deepTeal text-mini font-light xl:leading-[100%] xl:tracking-[0px]">
                {review?.tag}
              </span>
            </div>
            <p className="text-obsidianBlack text-textBase font-light mt-[10px] mb-[8px] lg:mt-[18px] lg:mb-[12px] xl:leading-[100%] xl:tracking-[0px]">
              {review?.text}
            </p>
            <div className="flex flex-col gap-[2px]">
              <span className="text-obsidianBlack text-textBase text-opacity-70 font-light xl:leading-[100%] xl:tracking-[0px]">
                {review?.name}
              </span>
              <span className="text-obsidianBlack text-mini text-opacity-40 font-light xl:leading-[100%] xl:tracking-[0px]">
                {review?.date}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-1 order-1 lg:order-2">
        <div className="bg-white border-[2px] border-solid border-offWhite rounded-[16px]">
          <div className="flex justify-between items-center pt-[10px] sm:pt-[20px] px-[10px] sm:px-[20px]">
            <div className="flex items-center gap-[12px]">
              <span className="text-obsidianBlack font-light text-titleMid lg:text-titleXxxlPlus xl:leading-[100%] xl:tracking-[0px]">
                {averageRating}
              </span>
              <StarIcon
                fill="#FFD700"
                stroke="#FFD700"
                className="w-[28px] h-[28px] lg:w-[42px] lg:h-[42px]"
              />
            </div>
            <div className="flex justify-center items-center">
              <p className="text-obsidianBlack text-opacity-40 text-textSm font-light xl:leading-[100%] xl:tracking-[0px]">
                {totalReviews}{" "}
                {t("projectDetailProfessionalProfileConstants.reviews")}
              </p>
            </div>
          </div>

          <div className="w-full h-[1px] bg-graySoft bg-opacity-40 my-[10px] lg:my-[18px]" />

          <div className="space-y-[10px] pb-[10px] sm:pb-[20px] px-[10px] sm:px-[20px]">
            {ratingBreakdown?.map((item) => (
              <div key={item?.stars} className="flex items-center gap-[27px]">
                <div className="flex items-center gap-[4px]">
                  <div className="w-[10px] h-[20px] flex items-center justify-center">
                    <span className="text-obsidianBlack text-textBase font-light text-opacity-50 xl:leading-[100%] xl:tracking-[0px]">
                      {item?.stars}
                    </span>
                  </div>
                  <StarIcon
                    fill="#FFD700"
                    stroke="#FFD700"
                    className="w-4 h-4"
                  />
                </div>
                <BaseProgressBar percentage={item?.percentage} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewContent;
