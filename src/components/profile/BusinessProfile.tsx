"use client";
import Image from "next/image";
import React, { useState } from "react";
import BannerImage from "@/assets/images/project_details_portfolio_banner_image.jpg";
import { getTranslationSync } from "@/i18n/i18n";
import BaseFileUpload from "../base/BaseFileUpload";
import {
  ChevronDownIcon,
  InputFieldMailIcon,
  InputFieldPhoneIcon,
  InputFieldUserIcon,
  LocationPinIcon,
  SaveChangesArrowIcon,
  UploadIcon,
} from "@/assets/icons/CommonIcons";
import BaseDropdown from "../base/BaseDropdown";
import BaseInput from "../base/BaseInput";
import BaseButton from "../base/BaseButton";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  emailRegex,
  phoneRegex,
  validationMessages,
  selectPlaceHolder,
  inputPlaceHolder,
} from "../constants/Validation";
import ServiceModal from "./ServiceModal";
import AreaModal from "./AreaModal";

const UpdateProfileApi = (data: {
  name: string;
  email: string;
  phone: string;
  city: string;
  profileImage: string | null;
}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, 1000);
  });
};

const UpdateServicesApi = (services: string[]) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(services);
    }, 800);
  });
};

const UpdateAreasApi = (areas: string[]) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(areas);
    }, 800);
  });
};

function BusinessProfile() {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [services, setServices] = React.useState<string[]>([]);
  const [area, setArea] = useState<string[]>([]);

  const handleImageChange = (imageUrl: string | null) => {
    setProfileImage(imageUrl);
  };
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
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

  const formik = useFormik({
    initialValues: { name: "", email: "", phone: "", city: "" },
    validationSchema: Yup.object({
      name: Yup.string().required(
        validationMessages.required(t("profilePageConstants.companyName"))
      ),
      email: Yup.string()
        .required(validationMessages.required(t("logInLabel.email")))
        .matches(emailRegex, validationMessages.format(t("logInLabel.email"))),
      phone: Yup.string()
        .required(validationMessages.required(t("profilePageConstants.phone")))
        .matches(
          phoneRegex,
          validationMessages.format(t("profilePageConstants.phone"))
        ),
      city: Yup.string().required(
        validationMessages.required(t("profilePageConstants.city"))
      ),
    }),
    onSubmit: async (values, { resetForm }) => {
      const payload = {
        ...values,
        profileImage,
      };
      console.info("Form values : ",payload);
      await UpdateProfileApi(payload);
      resetForm({ values });
    },
  });

  const handleServiceSave = async () => {
    if (!hasServiceChanges) return;
    await UpdateServicesApi(services);
    console.info("Selected services",services)
  };

  const handleAreaSave = async () => {
    if (!hasAreaChanges) return;
    await UpdateAreasApi(area);
    console.info("Selected areas" , area)
  };

  const hasChanges = formik.dirty || profileImage !== null;
  const hasServiceChanges = services.length > 0;
  const hasAreaChanges = area.length > 0;

  const labelClassName =
    "text-stoneGray text-textSm mb-[4px] xl:leading-[20px] xl:tracking-[0%]";
  const inputClassName =
    "font-light text-textBase px-[38px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-obsidianBlack placeholder:text-opacity-30 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <div className="rounded-[16px] bg-white shadow-[0px_8px_16px_0px_#108A0008]overflow-hidden">
      <div className="relative w-full">
        <div className="relative w-full h-[200px] rounded-t-[16px] overflow-hidden">
          <Image
            src={BannerImage}
            alt={t("projectDetailProfessionalProfileConstants.bannerImageAlt")}
            fill
            className="object-cover"
          />
          <div className="absolute top-[14px] right-[14px] bg-opacity-95 inline-flex px-[12px] py-[4px] bg-white text-deepTeal font-medium text-textBase xl:leading-[100%] xl:tracking-[0px] rounded-[8px]">
            {t("profilePageConstants.shareProfile")}
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 top-[200px] rounded-[60px] overflow-hidden -translate-y-1/2 z-10 border-solid border-white">
          <BaseFileUpload
            name="profileImage"
            accept="image/*"
            customUI={true}
            imagePreview={profileImage}
            onImageChange={handleImageChange}
            containerClassName="relative w-[100px] h-[100px] lg:w-[114px] lg:h-[114px] bg-offWhite border-solid border border-lightGrayGamma overflow-visible"
            uploadPlaceholder={
              <div className="w-full h-full flex flex-col items-center justify-center">
                <UploadIcon className="text-stoneGray mb-[14px]" />
                <span className="text-stoneGray text-textSm font-light xl:leading-[20px] xl:tracking-[0%]">
                  {t("profilePageConstants.upload")}
                </span>
              </div>
            }
            editButtonLabel={t("profilePageConstants.edit")}
            editButtonClassName="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-0 text-white bg-obsidianBlack bg-opacity-75 text-textSm border-none rounded-t-[0px] rounded-b-[8px] font-light xl:leading-[20px] xl:tracking-[0%] w-[100px] h-[28px] px-2 py-1 cursor-pointer hover:bg-opacity-90 transition-all"
            showEditButton={true}
          />
        </div>
      </div>
      <div className="p-[20px] md:p-[40px] lg:p-[76px] mt-[33px]">
        <form onSubmit={formik.handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            <div className="space-y-[20px]">
              <BaseInput
                label={t("profilePageConstants.companyName")}
                name="name"
                type="text"
                placeholder={inputPlaceHolder(
                  t("profilePageConstants.companyName")
                )}
                icon={<InputFieldUserIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.name}
                error={formik.errors.name}
                touched={formik.touched.name}
                fullWidth
                labelClassName={labelClassName}
                className={inputClassName}
              />
              <BaseInput
                label={t("profilePageConstants.phone")}
                name="phone"
                type="tel"
                placeholder={inputPlaceHolder(t("profilePageConstants.phone"))}
                icon={<InputFieldPhoneIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.phone}
                error={formik.errors.phone}
                touched={formik.touched.phone}
                fullWidth
                labelClassName={labelClassName}
                className={inputClassName}
              />
            </div>

            <div className="space-y-[20px]">
              <BaseInput
                label={t("logInLabel.email")}
                name="email"
                type="email"
                placeholder={inputPlaceHolder(t("logInLabel.email"))}
                icon={<InputFieldMailIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.email}
                error={formik.errors.email}
                touched={formik.touched.email}
                fullWidth
                labelClassName={labelClassName}
                className={inputClassName}
              />
              <BaseDropdown
                label={t("profilePageConstants.city")}
                name="city"
                placeholder={selectPlaceHolder(t("profilePageConstants.city"))}
                icon={<LocationPinIcon className="opacity-30" />}
                endIcon={
                  <ChevronDownIcon className="text-obsidianBlack opacity-30 w-[20px] h-[20px]" />
                }
                onChange={(value) => formik.setFieldValue("city", value)}
                handleBlur={formik.handleBlur}
                value={formik.values.city}
                error={formik.errors.city}
                touched={formik.touched.city}
                options={cities}
                fullWidth
                labelClassName={labelClassName}
                className="font-light text-textBase text-obsidianBlack rounded-[8px] border border-lightGrayGamma focus:ring-0"
              />
            </div>
          </div>

          <div className="flex justify-end mt-[30px] pb-[46px] border-0 border-solid border-b border-graySoft">
            <BaseButton
              type="submit"
              disabled={!hasChanges}
              className={`${
                hasChanges
                  ? "text-white bg-deepTeal"
                  : "text-obsidianBlack text-opacity-25 bg-grayDelta"
              } gap-[4px] rounded-[8px] font-medium text-textSm border-none px-[15px] py-[10px] xl:leading-[100%] xl:tracking-[0px]`}
              label={t("profilePageConstants.saveChanges")}
              endIcon={
                <SaveChangesArrowIcon
                  className={`${
                    hasChanges
                      ? "text-white"
                      : "text-obsidianBlack text-opacity-25"
                  }`}
                />
              }
            />
          </div>
        </form>
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between py-[24px] gap-[10px]">
          <div>
            <p className="text-obsidianBlack text-opacity-40 text-textSm xl:leading-[100%] xl:tracking-[0px] font-light">
              {t("projectDetailProfessionalProfileConstants.servicesOffered")}
            </p>
            <ServiceModal value={services} onChange={setServices} />
            <BaseButton
              type="submit"
              onClick={handleServiceSave}
              disabled={!hasServiceChanges}
              className={`${
                hasServiceChanges
                  ? "text-white bg-deepTeal"
                  : "text-obsidianBlack text-opacity-25 bg-grayDelta"
              } gap-[4px] rounded-[8px] font-medium text-textSm border-none px-[15px] py-[10px] xl:leading-[100%] xl:tracking-[0px] mt-[30px]`}
              label={t("profilePageConstants.saveChanges")}
              endIcon={
                <SaveChangesArrowIcon
                  className={`${
                    hasServiceChanges
                      ? "text-white"
                      : "text-obsidianBlack text-opacity-25"
                  }`}
                />
              }
            />
          </div>
          <div>
            <p className="text-obsidianBlack text-opacity-40 text-textSm xl:leading-[100%] xl:tracking-[0px] font-light">
              {t("projectDetailProfessionalProfileConstants.workAreas")}
            </p>
            <AreaModal value={area} onChange={setArea} />
            <BaseButton
              type="submit"
              onClick={handleAreaSave}
              disabled={!hasAreaChanges}
              className={`${
                hasAreaChanges
                  ? "text-white bg-deepTeal"
                  : "text-obsidianBlack text-opacity-25 bg-grayDelta"
              } gap-[4px] rounded-[8px] font-medium text-textSm border-none px-[15px] py-[10px] xl:leading-[100%] xl:tracking-[0px] mt-[30px]`}
              label={t("profilePageConstants.saveChanges")}
              endIcon={
                <SaveChangesArrowIcon
                  className={`${
                    hasAreaChanges
                      ? "text-white"
                      : "text-obsidianBlack text-opacity-25"
                  }`}
                />
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessProfile;
