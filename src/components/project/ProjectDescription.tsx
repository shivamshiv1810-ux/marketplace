"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import BaseInput from "@/components/base/BaseInput";
import BaseFileUpload from "@/components/base/BaseFileUpload";
import BaseButton from "@/components/base/BaseButton";
import {
  BackArrowIcon,
  NextArrowIcon,
  UploadIcon,
} from "@/assets/icons/CommonIcons";

import { getTranslationSync } from "@/i18n/i18n";
import { validationMessages } from "@/components/constants/Validation";
import { routePath } from "@/components/constants/RoutePath";

function ProjectDescription() {
  const router = useRouter();
  const [projectImage, setProjectImage] = useState<string | null>(null);

  const t = (key: string, params?: Record<string, string>) =>
    getTranslationSync(key, params);

  const formik = useFormik({
    initialValues: {
      projectTitle: "",
      projectDescription: "",
      projectImage: "",
    },
    validationSchema: Yup.object({
      projectTitle: Yup.string().required(
        validationMessages.required(
          t(
            "createProjectPageConstants.projectDescriptionPageConstants.projectTitle"
          )
        )
      ),
      projectDescription: Yup.string().required(
        validationMessages.required(
          t(
            "createProjectPageConstants.projectDescriptionPageConstants.projectDescription"
          )
        )
      ),
      projectImage: Yup.string().required(
        validationMessages.required(
          t(
            "createProjectPageConstants.projectDescriptionPageConstants.projectImageUpload"
          )
        )
      ),
    }),
    onSubmit: () => {
      router.push(routePath.createProjectProjectLocation);
    },
    validateOnMount: true,
  });

  const handleImageChange = (imageUrl: string | null) => {
    setProjectImage(imageUrl);
    formik.setFieldValue("projectImage", imageUrl);
    formik.setFieldTouched("projectImage", true);
  };

  const handleNextClick = () => {
    formik.setTouched({
      projectTitle: true,
      projectDescription: true,
      projectImage: true,
    });
    formik.submitForm();
  };

  const labelClassName =
    "text-stoneGray text-textSm mb-[4px] xl:leading-[20px] xl:tracking-[0%]";

  const inputClassName =
    "font-light text-textBase px-[16px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-stoneGray placeholder:text-opacity-50 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <>
      <div className="rounded-[16px] bg-white shadow-[0px_8px_16px_0px_#108A0008]">
        <p className="border-b border-0 border-solid border-graySoft border-opacity-50 px-[20px] py-[18px] text-textLg xl:leading-[100%] xl:tracking-[0px] text-obsidianBlack">
          {t(
            "createProjectPageConstants.projectDescriptionPageConstants.projectDescription"
          )}
        </p>

        <form onSubmit={formik.handleSubmit}>
          <div className="px-[20px] pt-[24px] pb-[20px] space-y-[24px]">
            <BaseInput
              name="projectTitle"
              label={t(
                "createProjectPageConstants.projectDescriptionPageConstants.projectTitle"
              )}
              value={formik.values.projectTitle}
              onChange={formik.handleChange}
              handleBlur={formik.handleBlur}
              touched={formik.touched.projectTitle}
              error={formik.errors.projectTitle}
              placeholder={t(
                "createProjectPageConstants.projectDescriptionPageConstants.projectTitlePlaceholder"
              )}
              labelClassName={labelClassName}
              className={inputClassName}
            />
            <BaseInput
              name="projectDescription"
              type="textarea"
              label={t(
                "createProjectPageConstants.projectDescriptionPageConstants.projectDescription"
              )}
              value={formik.values.projectDescription}
              onChange={formik.handleChange}
              handleBlur={formik.handleBlur}
              touched={formik.touched.projectDescription}
              error={formik.errors.projectDescription}
              placeholder={t(
                "createProjectPageConstants.projectDescriptionPageConstants.projectDescriptionPlaceholder"
              )}
              labelClassName={labelClassName}
              className={inputClassName}
            />
            <BaseFileUpload
              name="projectImage"
              accept="image/*"
              customUI
              label={t(
                "createProjectPageConstants.projectDescriptionPageConstants.projectImageUpload"
              )}
              labelClassName={labelClassName}
              imagePreview={projectImage}
              onImageChange={handleImageChange}
              error={formik.errors.projectImage}
              touched={formik.touched.projectImage}
              containerClassName="bg-offWhite py-[32px] rounded-[8px] border border-lightGrayGamma"
              uploadPlaceholder={
                <div className="flex flex-col items-center">
                  <UploadIcon className="mb-[10px]" />
                  <span className="text-textSm text-stoneGray">
                    {t(
                      "createProjectPageConstants.projectDescriptionPageConstants.projectUploadImagePlaceholder"
                    )}
                  </span>
                </div>
              }
              editButtonLabel={t("profilePageConstants.edit")}
              showEditButton
            />
          </div>
        </form>
      </div>
      <div className="flex justify-between mt-[24px] px-[20px]">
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

export default ProjectDescription;
