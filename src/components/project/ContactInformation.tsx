"use client";
import { getTranslationSync } from "@/i18n/i18n";
import React, { useState } from "react";
import BaseInput from "../base/BaseInput";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  emailRegex,
  inputPlaceHolder,
  phoneRegex,
  validationMessages,
} from "../constants/Validation";
import {
  BackArrowIcon,
  NextArrowIcon,
  ProjectStatusIcon,
} from "@/assets/icons/CommonIcons";
import BaseButton from "../base/BaseButton";
import { useRouter } from "next/navigation";
import BaseCheckbox from "../base/BaseCheckbox";

function ContactInformation() {
  const [isContactSelected, setIsContactSelected] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const router = useRouter();
  const contactDetails = {
    id: 1,
    fullName: "John Deo",
    contactNumber: "+1 234 567 0480",
    email: "acde@gmai.com",
  };
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required(
        validationMessages.required(
          t("createProjectPageConstants.contactDetailsPageConstants.fullName")
        )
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
    }),
    onSubmit: () => {},
  });
  const handleContactToggle = () => {
    setIsContactSelected((prev) => {
      const next = !prev;

      if (next) {
        formik.setValues({
          ...formik.values,
          fullName: contactDetails.fullName,
          email: contactDetails.email,
          phone: contactDetails.contactNumber,
        });
      } else {
        formik.setValues({
          ...formik.values,
          fullName: "",
          email: "",
          phone: "",
        });
      }

      return next;
    });
  };
  const labelClassName =
    "text-stoneGray text-textSm mb-[4px] xl:leading-[20px] space-y-[12px] xl:tracking-[0%]";
  const inputClassName =
    "font-light text-textBase px-[16px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-stoneGray placeholder:text-opacity-50 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <>
      <div className="rounded-[16px] bg-white shadow-[0px_8px_16px_0px_#108A0008]">
        <p className="border-0 border-solid border-b border-graySoft border-opacity-50 px-[20px] py-[18px] text-textLg text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
          {t("createProjectPageConstants.contactDetails")}
        </p>
        <div className="px-[20px]">
          <div className="border-0 border-solid border-b pt-[20px] pb-[24px] border-graySoft border-opacity-50">
            <div className="flex gap-[15px] items-center px-[16px] pt-[12px] pb-[16px] rounded-[8px] bg-offWhite ">
              <BaseButton
                className="h-[24px] w-[24px] bg-white rounded-[16px] border-solid border border-lightGrayGamma cursor-pointer flex items-center justify-center"
                onClick={handleContactToggle}
              >
                {isContactSelected && (
                  <ProjectStatusIcon size={14} stroke="#181818" />
                )}
              </BaseButton>

              <div>
                <p className="text-textBase font-light xl:leading-[20px] xl:tracking-[0%] space-y-[12px] text-obsidianBlack">
                  {contactDetails.fullName}
                </p>
                <div className="flex gap-[4px]">
                  <p className="text-textSm text-stoneGray xl:leading-[20px] xl:tracking-[0%] space-y-[12px] ">
                    {contactDetails.contactNumber} |
                  </p>
                  <p className="text-textSm text-stoneGray xl:leading-[20px] xl:tracking-[0%] space-y-[12px]">
                    {contactDetails.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <form>
            <p className="text-textBase font-light text-obsidianBlack xl:leading-[20px] xl:tracking-[0%] py-[16px] space-y-[12px]">
              {t(
                "createProjectPageConstants.contactDetailsPageConstants.addNew"
              )}
            </p>
            <div className="space-y-[24px]">
              <BaseInput
                name="fullName"
                label={t(
                  "createProjectPageConstants.projectLocationPageConstants.streetAddress"
                )}
                value={formik.values.fullName}
                onChange={formik.handleChange}
                touched={formik.touched.fullName}
                handleBlur={formik.handleBlur}
                error={formik.errors.fullName}
                placeholder={inputPlaceHolder(
                  t(
                    "createProjectPageConstants.contactDetailsPageConstants.fullName"
                  )
                )}
                labelClassName={labelClassName}
                className={inputClassName}
              />
              <BaseInput
                name="email"
                type="email"
                label={t("logInLabel.email")}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.email}
                error={formik.errors.email}
                touched={formik.touched.email}
                placeholder={inputPlaceHolder(t("logInLabel.email"))}
                labelClassName={labelClassName}
                className={inputClassName}
              />
              <BaseInput
                label={t("profilePageConstants.phone")}
                name="phone"
                type="tel"
                placeholder={inputPlaceHolder(t("profilePageConstants.phone"))}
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
            <div className="mt-[20px] mb-[25px]">
              <BaseCheckbox
                name="agreeTerms"
                checked={isChecked}
                onChange={setIsChecked}
                label={t(
                  "createProjectPageConstants.contactDetailsPageConstants.agreeTermsAndCondition"
                )}
                labelClassName="text-obsidianBlack font-light flex items-center xl:leading-[20px] xl:tracking-[0%] text-textSm"
                checkboxClassName="accent-deepTeal border border-lightGrayGamma focus:ring-0"
              />
            </div>
          </form>
        </div>
      </div>
      <div className="flex justify-between mt-[24px] px-[20px] flex-wrap gap-[10px]">
        <BaseButton
          className="bg-white text-textSm font-medium text-obsidianBlack py-[10px] px-[24px] border-none rounded-[8px] shadow-[0px_8px_16px_0px_#108A0008] xl:leading-[100%] xl:tracking-[0px]"
          startIcon={<BackArrowIcon />}
          label={t("commonConstants.back")}
          onClick={() => router.back()}
        />
        <BaseButton
          label={t("commonConstants.submit")}
          className="px-[17px] py-[10px] text-textSm bg-deepTeal border-0 font-medium rounded-[8px] xl:leading-[100%] xl:tracking-[0px]"
          endIcon={<NextArrowIcon />}
        />
      </div>
    </>
  );
}

export default ContactInformation;
