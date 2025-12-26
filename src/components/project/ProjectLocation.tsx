"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import BaseInput from "../base/BaseInput";
import {
  BackArrowIcon,
  ChevronDownIcon,
  NextArrowIcon,
  ProjectStatusIcon,
} from "@/assets/icons/CommonIcons";
import { getTranslationSync } from "@/i18n/i18n";
import BaseDropdown from "../base/BaseDropdown";
import {
  inputPlaceHolder,
  selectPlaceHolder,
  validationMessages,
} from "../constants/Validation";
import BaseButton from "../base/BaseButton";
import { useRouter } from "next/navigation";
import { routePath } from "../constants/RoutePath";

function  ProjectLocation() {
  const router = useRouter();

  const address = {
    id: 1,
    city: "Oslo",
    address: "123 Main Street, Oslo",
    postalCode: "245 021",
  };

  const cities = [
    { value: "oslo", label: "Oslo" },
    { value: "bergen", label: "Bergen" },
    { value: "trondheim", label: "Trondheim" },
    { value: "stavanger", label: "Stavanger" },
    { value: "bærum", label: "Bærum" },
    { value: "kristiansand", label: "Kristiansand" },
    { value: "drammen", label: "Drammen" },
    { value: "tromsø", label: "Tromsø" },
    { value: "sandnes", label: "Sandnes" },
    { value: "ålesund", label: "Ålesund" },
  ];

  const [isAddressSelected, setIsAddressSelected] = React.useState(false);

  const t = (key: string, params?: Record<string, string>) =>
    getTranslationSync(key, params);

  const formik = useFormik({
    initialValues: {
      streetAddress: "",
      postalCode: "",
      city: "",
    },
    validationSchema: Yup.object({
      streetAddress: Yup.string().required(
        validationMessages.required(
          t(
            "createProjectPageConstants.projectLocationPageConstants.streetAddress"
          )
        )
      ),
      postalCode: Yup.string().required(
        validationMessages.required(
          t(
            "createProjectPageConstants.projectLocationPageConstants.postalCode"
          )
        )
      ),
      city: Yup.string().required(
        validationMessages.required(t("profilePageConstants.city"))
      ),
    }),
    onSubmit: () => {
      router.push(routePath.createProjectContactInformation);
    },
    validateOnMount: true,
  });

  const handleAddressToggle = () => {
    setIsAddressSelected((prev) => {
      const next = !prev;

      if (next) {
        const matchedCity = cities.find(
          (c) => c.label.toLowerCase() === address.city.toLowerCase()
        );

        formik.setValues({
          streetAddress: address.address,
          postalCode: address.postalCode,
          city: matchedCity ? matchedCity.value : "",
        });
      } else {
        formik.setValues({
          streetAddress: "",
          postalCode: "",
          city: "",
        });
      }

      return next;
    });
  };
  const handleNextClick = () => {
    formik.setTouched({
      streetAddress: true,
      postalCode: true,
      city: true,
    });

    formik.submitForm();
  };

  const labelClassName =
    "text-stoneGray text-textSm mb-[4px] xl:leading-[20px] space-y-[12px] xl:tracking-[0%]";
  const inputClassName =
    "font-light text-textBase px-[16px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-stoneGray placeholder:text-opacity-50 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";
  return (
    <>
      <div className="rounded-[16px] bg-white shadow-[0px_8px_16px_0px_#108A0008]">
        <p className="border-solid border-0 border-b border-graySoft border-opacity-50 px-[20px] py-[18px] text-textLg text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
          {t("createProjectPageConstants.projectLocation")}
        </p>

        <div className="p-[20px]">
          <div className="border-0 border-solid border-b pb-[24px] border-graySoft border-opacity-50">
            <div className="flex gap-[15px] items-center px-[16px] pt-[12px] pb-[16px] rounded-[8px] bg-offWhite ">
              <BaseButton
                className="h-[24px] w-[24px] bg-white rounded-[16px] border-solid border border-lightGrayGamma flex items-center justify-center"
                onClick={handleAddressToggle}
              >
                {isAddressSelected && (
                  <ProjectStatusIcon size={14} stroke="#181818" />
                )}
              </BaseButton>
              <div>
                <p className="text-textBase font-light xl:leading-[20px] xl:tracking-[0%] space-y-[12px] text-obsidianBlack">
                  {address.city}
                </p>
                <p className="text-textSm text-stoneGray xl:leading-[20px] xl:tracking-[0%] space-y-[12px]">
                  {address.address} - {address.postalCode}
                </p>
              </div>
            </div>
          </div>
          <form>
            <p className="pt-[18px] pb-[16px] text-textBase font-light xl:leading-[20px] xl:tracking-[0%] space-y-[12px]">
              {t(
                "createProjectPageConstants.projectLocationPageConstants.addNewAddress"
              )}
            </p>
            <div className="space-y-[24px]">
              <BaseInput
                name="streetAddress"
                label={t(
                  "createProjectPageConstants.projectLocationPageConstants.streetAddress"
                )}
                value={formik.values.streetAddress}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                touched={formik.touched.streetAddress}
                error={formik.errors.streetAddress}
                placeholder={inputPlaceHolder(
                  t(
                    "createProjectPageConstants.projectLocationPageConstants.streetAddress"
                  )
                )}
                labelClassName={labelClassName}
                className={inputClassName}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
                <BaseInput
                  name="postalCode"
                  label={t(
                    "createProjectPageConstants.projectLocationPageConstants.postalCode"
                  )}
                  value={formik.values.postalCode}
                  onChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  touched={formik.touched.postalCode}
                  error={formik.errors.postalCode}
                  placeholder={inputPlaceHolder(
                    t(
                      "createProjectPageConstants.projectLocationPageConstants.postalCode"
                    )
                  )}
                  labelClassName={labelClassName}
                  className={inputClassName}
                />

                <BaseDropdown
                  label={t("profilePageConstants.city")}
                  name="city"
                  placeholder={selectPlaceHolder(
                    t("profilePageConstants.city")
                  )}
                  endIcon={
                    <ChevronDownIcon className="opacity-30 w-[20px] h-[20px]" />
                  }
                  onChange={(value) => formik.setFieldValue("city", value)}
                  handleBlur={formik.handleBlur}
                  value={formik.values.city}
                  error={formik.errors.city}
                  touched={formik.touched.city}
                  options={cities}
                  fullWidth
                  labelClassName={labelClassName}
                  className="font-light text-textBase text-stoneGray text-opacity-50 rounded-[8px] border border-lightGrayGamma"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="flex justify-between mt-[24px] px-[20px] gap-[10px]">
        <BaseButton
          startIcon={<BackArrowIcon />}
          label={t("commonConstants.back")}
          onClick={() => router.back()}
          className="bg-white text-textSm font-medium text-obsidianBlack py-[10px] px-[24px] border-none rounded-[8px] shadow-[0px_8px_16px_0px_#108A0008] xl:leading-[100%] xl:tracking-[0px]"
        />
        <BaseButton
          label={t("commonConstants.next")}
          endIcon={<NextArrowIcon />}
          onClick={handleNextClick}
          className="px-[24px] py-[10px] bg-deepTeal text-textSm font-medium rounded-[8px] xl:leading-[100%] xl:tracking-[0px] border-0"
        />
      </div>
    </>
  );
}

export default ProjectLocation;
