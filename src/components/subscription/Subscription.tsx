"use client";
import {
  BackArrowIcon,
  SubscriptionChipCheckedIcon,
  SubscriptionChipIcon,
} from "@/assets/icons/CommonIcons";
import React, { useState } from "react";
import BaseCheckbox from "../base/BaseCheckbox";
import BaseButton from "../base/BaseButton";
import { getTranslationSync } from "@/i18n/i18n";
import { commonLabels } from "../constants/Common";

function Subscription() {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null);
  const currentBalance = { availableChips: 0 };
  const packageData = [
    {
      id: 1,
      clips: 100,
      price: 50,
      pricePerClip: 2,
    },
    {
      id: 2,
      clips: 250,
      price: 100,
      pricePerClip: 2,
    },
    {
      id: 3,
      clips: 500,
      price: 179,
      pricePerClip: 2.5,
    },
    {
      id: 4,
      clips: 100,
      price: 50,
      pricePerClip: 2,
    },
    {
      id: 5,
      clips: 250,
      price: 100,
      pricePerClip: 2,
    },
    {
      id: 6,
      clips: 500,
      price: 179,
      pricePerClip: 2.5,
    },
    {
      id: 7,
      clips: 500,
      price: 179,
      pricePerClip: 2.5,
    },
  ];

  const history = [
    {
      id: 1,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
    {
      id: 2,
      title: "Clip Package",
      date: "25 Dec 2025, 5:16 AM",
      status: "Purchased",
      clips: 1000,
    },
    {
      id: 3,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
    {
      id: 4,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
    {
      id: 5,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
    {
      id: 6,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
    {
      id: 7,
      title: "Kitchen Renovation",
      date: "25 Dec 2025, 5:16 AM",
      status: "Applied",
      clips: -2,
    },
  ];
  return (
    <div className="px-[20px] sm:px-[40px] desktop:px-[0px]">
      <div className="flex gap-[10px] items-center">
        <BackArrowIcon size={24} />
        <p className="text-obsidianBlack text-titleMid font-light xl:leading-[100%] xl:tracking-[0px]">
          {t("subscriptionPageConstants.subscriptionHeader")}
        </p>
      </div>
      <div className="mt-[20px] flex gap-[24px] flex-col md:flex-row">
        <div className="bg-white rounded-t-[16px] shadow-[0px_8px_16px_0px_#108A0008] p-[20px] w-full md:w-[550px] lg:w-[600px] desktop:w-[650px]">
          <div className="bg-deepTeal bg-opacity-5 px-[20px] py-[16px] flex justify-between items-center gap-[20px] flex-wrap rounded-[16px] mb-[30px]">
            <div>
              <p className="text-obsidianBlack text-opacity-70 text-textSm xl:leading-[100%] xl:tacking-[0px] ">
                {t("subscriptionPageConstants.currentBalance")}
              </p>
              <p className="mt-[6px] font-medium desktop:text-titleLg md:text-titleMd xl:leading-[100%] xl:tracking-[0px] text-obsidianBlack">
                {currentBalance?.availableChips}{" "}
                {t("subscriptionPageConstants.clips")}
              </p>
            </div>
            <SubscriptionChipIcon />
          </div>
          <div className="mb-[12px]">
            <p className="text-obsidianBlack text-opacity-40 text-textSm font-light xl:leading-[100%] xl:tacking-[0px]">
              {t("subscriptionPageConstants.choosePackage")}
            </p>
          </div>
          <div className="bg-white border-solid border-2 border-offWhite rounded-[16px]">
            {packageData?.map((pkg) => (
              <div
                key={pkg?.id}
                className={`${
                  selectedPackage === pkg?.id
                    ? "bg-deepTeal bg-opacity-5"
                    : "bg-white"
                }`}
              >
                <div className="mx-[20px] py-[20px] flex justify-between items-center border-solid border-0 border-b border-graySoft border-opacity-50">
                  <div className="flex gap-[14px]">
                    <BaseCheckbox
                      name={`package-${pkg?.id}`}
                      checked={selectedPackage === pkg?.id}
                      onChange={(checked) =>
                        setSelectedPackage(checked ? pkg?.id ?? null : null)
                      }
                      checkboxClassName="border-2 border-offWhite"
                    />

                    <div className="flex gap-[6px] items-start">
                      <SubscriptionChipCheckedIcon />

                      <div>
                        <p className="text-obsidianBlack text-textBase font-light mb-[2px] xl:leading-[100%] xl:tracking-[0px]">
                          {pkg?.clips} {t("subscriptionPageConstants.clips")}
                        </p>
                        <p className="text-mini font-light text-obsidianBlack text-opacity-50 xl:leading-[100%] xl:tracking-[0px]">
                          {commonLabels?.dollar}
                          {pkg?.pricePerClip}{" "}
                          {t("subscriptionPageConstants.perClip")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-deepTeal text-textBase font-medium xl:leading-[100%] xl:tracking-[0px]">
                    {commonLabels?.dollar}
                    {pkg?.price}
                  </p>
                </div>
              </div>
            ))}

            <div className="px-[20px] pt-[16px] pb-[20px] text-right">
              <BaseButton
                label={t("subscriptionPageConstants.sendRequestButtonText")}
                className="bg-deepTeal rounded-[8px] px-[26px] py-[10px] text-textSm font-medium border-0 xl:leading-[100%] xl:tracking-[0px]"
              />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-t-[16px] border-solid border-2 border-offWhite w-full md:w-[500px] lg:w-[550px] desktop:w-[600px]">
          <div className="border-solid border-b border-0 border-graySoft border-opacity-50 p-[20px]">
            <p className="text-titleMid font-light text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
              {t("subscriptionPageConstants.clipUsageHistory")}
            </p>
          </div>
          <div className="px-[20px]">
            {history?.map((item, index) => {
              const isLastItem = index === (history?.length ?? 0) - 1;

              return (
                <div
                  key={item?.id}
                  className={`py-[16px] flex justify-between ${
                    isLastItem
                      ? ""
                      : "border-solid border-0 border-b border-graySoft border-opacity-50"
                  }`}
                >
                  <div>
                    <p className="text-obsidianBlack font-light text-textBase xl:leading-[100%] xl:tracking-[0px]">
                      {item?.title}
                    </p>

                    <p className="mt-[2px] text-obsidianBlack text-opacity-50 text-mini font-light xl:leading-[100%] xl:tracking-[0px]">
                      {item?.date}
                    </p>

                    <div
                      className={`mt-[6px] inline-flex items-center justify-center rounded-[14px] px-[12px] py-[4px] text-mini font-light xl:leading-[100%] xl:tracking-[0px] ${
                        item?.status === commonLabels?.purchased
                          ? "bg-deepTeal bg-opacity-5 text-deepTeal"
                          : "bg-vividBlue bg-opacity-5 text-vividBlue"
                      }`}
                    >
                      {item?.status}
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-textBase font-light xl:leading-[100%] xl:tracking-[0px] ${
                        (item?.clips ?? 0) > 0
                          ? "text-deepTeal"
                          : "text-redPrimary"
                      }`}
                    >
                      {(item?.clips ?? 0) > 0 ? `+${item.clips}` : item.clips}
                    </p>

                    <p className="text-obsidianBlack text-opacity-50 text-mini font-light xl:leading-[100%] xl:tracking-[0px]">
                      {t("subscriptionPageConstants.clips")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscription;
