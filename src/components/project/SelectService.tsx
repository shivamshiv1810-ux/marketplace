"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BaseButton from "@/components/base/BaseButton";
import { NextArrowIcon } from "@/assets/icons/CommonIcons";
import { getTranslationSync } from "@/i18n/i18n";
import { routePath } from "@/components/constants/RoutePath";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { ListOfService } from "@/lib/api/ProjectApi";

interface ServiceItem {
  _id: string;
  category_name: string;
}

interface ServicesResponse {
    items: ServiceItem[];
}

export default function SelectService() {
  const dispatch = useAppDispatch();
  const services = useAppSelector(
    (state) => state.project.services
  ) as ServicesResponse;

  useEffect(() => {
    dispatch(
      ListOfService({
        payload: {
          type: "DETAILS",
        },
      })
    );
  }, [dispatch]);

  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (services?.items && services.items.length > 0 && selected === null) {
      setSelected(services.items[0].category_name);
    }
  }, [services, selected]);

  const handleSelect = (categoryName: string) => {
    setSelected(categoryName);
  };

  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  return (
    <>
      <div className="rounded-[16px] bg-white shadow-[0px_8px_16px_0px_#108A0008]">
        <p className="border-0 border-solid border-b border-graySoft border-opacity-40 px-[20px] py-[18px] text-textLg text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
          {t("createProjectPageConstants.selectServiceCategory")}
        </p>

        <div className="grid grid-cols-1 gap-[14px] px-[20px] pt-[24px] pb-[29px] sm:grid-cols-2 lg:grid-cols-3">
          {(services?.items || []).map((service) => {
            const isActive = selected === service?.category_name;
            return (
              <BaseButton
                key={service._id}
                type="button"
                onClick={() => handleSelect(service?.category_name)}
                className={`w-full rounded-[8px] border py-[19px] figmascreen:px-[96px] text-textMd transition xl:leading-[100%] xl:tracking-[0px] ${
                  isActive
                    ? "border-deepTeal border-opacity-50 bg-deepTeal bg-opacity-10 text-deepTeal border-2"
                    : "border-lightGrayAlpha border-2 text-obsidianBlack bg-white"
                }`}
              >
                {service?.category_name}
              </BaseButton>
            );
          })}
        </div>
      </div>
      <div className="mt-[24px] flex justify-end px-[20px]">
        <Link href={routePath.createProjectProjectDescription}>
          <BaseButton
            label={t("commonConstants.next")}
            className="px-[24px] py-[10px] bg-deepTeal rounded-[8px] xl:leading-[100%] xl:tracking-[0px] border-0"
            endIcon={<NextArrowIcon />}
          />
        </Link>
      </div>
    </>
  );
}