"use client";
import React, { useEffect, useState } from "react";
import BaseModal from "../base/BaseModal";
import {
  CloseIcon,
  LocationPinIcon,
  ImagesAttachedIcon,
  ProjectStatusIcon,
} from "@/assets/icons/CommonIcons";
import BaseButton from "../base/BaseButton";
import BaseInput from "../base/BaseInput";
import { getTranslationSync } from "@/i18n/i18n";
import { ProjectCardProps } from "./ProjectCard";
import { projectStatusData } from "../constants/Projects";
import { inputPlaceHolder } from "../constants/Validation";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

interface ProjectDetailsModalProps {
  visible: boolean;
  onHide: () => void;
  project: ProjectCardProps | null;
}

const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  visible,
  onHide,
  project,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    offerPrice: "",
    timeline: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApplyNow = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setFormData({
      offerPrice: "",
      timeline: "",
      message: "",
    });
  };

  const handleSubmit = () => {};

  useEffect(() => {
    if (!visible) {
      setShowForm(false);
      setFormData({
        offerPrice: "",
        timeline: "",
        message: "",
      });
    }
  }, [visible]);

  if (!project) return null;

  const labelClassName =
    "text-obsidianBlack text-textSm mb-[4px] xl:leading-[20px] xl:tracking-[0%]";
  const inputClassName =
    "font-light text-textBase px-[16px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-stoneGray placeholder:text-opacity-50 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <BaseModal
      visible={visible}
      onHide={onHide}
      maxWidth="1000px"
      showCloseIcon={false}
      header={
        <div className="flex items-center justify-between p-[10px] sm:p-[20px] border-0 border-solid border-b border-graySoft border-opacity-50">
          <h2 className="text-obsidianBlack text-textBase sm:text-textLg font-light xl:leading-[100%] xl:tracking-[0px]">
            {t("projectDetailsPageConstants.projectNumberPrefix")}
            {project?.id}
          </h2>
          <BaseButton onClick={onHide} className="bg-transparent border-none">
            <CloseIcon className="text-obsidianBlack opacity-30" />
          </BaseButton>
        </div>
      }
      footer={
        <div className="w-full p-[10px] sm:p-[20px]">
          {showForm ? (
            <div className="flex gap-[12px] justify-between">
              <BaseButton
                label={t("projectDetailsPageConstants.cancel")}
                onClick={handleCancel}
                className="w-full sm:w-auto sm:min-w-[250px] py-[10px] px-[24px] bg-obsidianBlack bg-opacity-5 border-none text-obsidianBlack text-opacity-50 rounded-[8px] text-textSm font-medium xl:leading-[100%] xl:tracking-[0px]"
              />
              <BaseButton
                label={t("projectDetailsPageConstants.applyNow")}
                onClick={handleSubmit}
                className="w-full sm:w-auto sm:min-w-[250px] py-[10px] px-[24px] bg-deepTeal text-white border-none rounded-[8px] text-textSm font-medium xl:leading-[100%] xl:tracking-[0px]"
              />
            </div>
          ) : (
            <div className="flex justify-end">
              <BaseButton
                label={t("projectDetailsPageConstants.applyNow")}
                onClick={handleApplyNow}
                className="w-full sm:w-auto sm:min-w-[250px] py-[10px] px-[24px] bg-deepTeal border-none text-white rounded-[8px] text-textSm font-medium xl:leading-[100%] xl:tracking-[0px]"
              />
            </div>
          )}
        </div>
      }
    >
      <div className="p-[10px] sm:p-[20px]">
        <div className="flex flex-col lg:flex-row gap-[16px]">
          <div className="w-full lg:w-[70%]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-[10px]">
              <h3 className="text-obsidianBlack text-textMd sm:text-titleMid font-light xl:leading-[100%] xl:tracking-[0px]">
                {project?.title}
              </h3>
              <span className="px-[12px] bg-bluePrimary text-bluePrimary py-[4px] rounded-[14px] text-textSm font-light xl:leading-[100%] xl:tracking-[0px] inline-block bg-opacity-15 w-fit">
                {project?.category}
              </span>
            </div>

            <div className="w-full lg:max-w-[448px] bg-mintUltraLight rounded-[8px] p-[12px] mt-[15px] mb-[10px]">
              <div className="flex items-center gap-[8px]">
                <div className="bg-white rounded-[6px] px-[13px] py-[11px] flex-shrink-0">
                  <LocationPinIcon className="text-obsidianBlack text-opacity-30" />
                </div>
                <div className="flex flex-col gap-[1px] min-w-0">
                  <span className="text-obsidianBlack text-textSm text-opacity-40 font-light xl:leading-[100%] xl:tracking-[0px]">
                    {t("projectDetailsPageConstants.infoCardlocationTitle")}
                  </span>
                  <span className="text-obsidianBlack text-textMd font-light xl:leading-[100%] xl:tracking-[0px] break-words">
                    {project?.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full lg:max-w-[448px] bg-mintUltraLight rounded-[8px] p-[12px]">
              <div className="flex items-end justify-between gap-[8px]">
                <div className="flex items-center gap-[8px] min-w-0">
                  <div className="bg-white rounded-[6px] px-[13px] py-[11px] flex-shrink-0">
                    <ImagesAttachedIcon className="text-obsidianBlack text-opacity-30" />
                  </div>
                  <div className="flex flex-col gap-[1px] min-w-0">
                    <span className="text-obsidianBlack text-textSm text-opacity-40 font-light xl:leading-[100%] xl:tracking-[0px]">
                      {t("projectDetailsPageConstants.infoCardimagesAttached")}
                    </span>
                    <span className="text-obsidianBlack text-textMd font-light xl:leading-[100%] xl:tracking-[0px]">
                      4 {t("projectDetailsPageConstants.images")}
                    </span>
                  </div>
                </div>
                <div className="flex items-center sm:flex-shrink-0">
                  <BaseButton
                    label={t(
                      "projectDetailsPageConstants.infoCardViewButtonText"
                    )}
                    className="px-[9px] py-[4px] bg-deepTeal bg-opacity-15 text-deepTeal rounded-[5px] text-mini font-medium border-none xl:leading-[100%] xl:tracking-[0px] whitespace-nowrap"
                  />
                </div>
              </div>
            </div>

            <div className="mt-[20px] sm:mt-[30px]">
              <p className="text-obsidianBlack text-textSm sm:text-textBase text-opacity-70 font-light xl:leading-[100%] xl:tracking-[0px]">
                {project?.description}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-[30%]">
            <div className="bg-mintUltraLight rounded-[16px]">
              <div className="text-obsidianBlack text-textSm sm:text-textBase font-light px-[16px] sm:px-[20px] py-[12px] sm:py-[17px] border-0 border-solid border-b border-white xl:leading-[100%] xl:tracking-[0px]">
                {t("projectDetailsPageConstants.statusCardProjectStatus")}
              </div>

              <ul className="space-y-[20px] sm:space-y-[26px] px-[16px] sm:px-[20px] py-[12px] sm:py-[17px]">
                {projectStatusData?.map((status, index) => (
                  <li
                    key={status?.id}
                    className="relative flex items-center gap-[10px]"
                  >
                    {index !== projectStatusData?.length - 1 && (
                      <span
                        className={`absolute left-[15px] sm:left-[18px] top-5 h-[40px] sm:h-[50px] w-[3px] ${
                          status?.isCompleted
                            ? "bg-deepTeal"
                            : "bg-deepTeal bg-opacity-10"
                        }`}
                      ></span>
                    )}
                    <div
                      className={`h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center rounded-full z-10 flex-shrink-0 ${
                        status?.isCompleted ? "bg-deepTeal" : "bg-white"
                      }`}
                    >
                      <ProjectStatusIcon
                        stroke={status?.isCompleted ? "white" : "black"}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-textSm sm:text-textBase font-light text-obsidianBlack mb-[2px] xl:leading-[100%] xl:tracking-[0px]">
                        {status?.title}
                      </div>
                      <div className="text-mini text-opacity-40 font-light text-obsidianBlack xl:leading-[100%] xl:tracking-[0px]">
                        {status?.date ??
                          t("projectDetailsPageConstants.pending")}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {showForm && (
          <div className="relative mt-[30px] pb-[24px]">
            <div className="absolute left-[-20px] right-[-20px] overflow-hidden bg-graySoft bg-opacity-50 h-[1px]" />
          </div>
        )}
        {showForm && (
          <div className="space-y-[14px]">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-[14px] sm:gap-[16px]">
              <BaseInput
                name="offerPrice"
                label={t("projectDetailsPageConstants.offerPrice")}
                value={formData.offerPrice}
                onChange={handleInputChange}
                placeholder={inputPlaceHolder(
                  t("projectDetailsPageConstants.offerPrice")
                )}
                labelClassName={labelClassName}
                className={inputClassName}
                type="text"
                fullWidth
              />
              <BaseInput
                name="timeline"
                label={t("projectDetailsPageConstants.timeLine")}
                value={formData.timeline}
                onChange={handleInputChange}
                placeholder={inputPlaceHolder(
                  t("projectDetailsPageConstants.timeLine")
                )}
                labelClassName={labelClassName}
                className={`${inputClassName} pr-[50px]`}
                type="number"
                fullWidth
                suffix={
                  Number(formData.timeline) > 1
                    ? t("projectDetailsPageConstants.daysSuffix")
                    : t("projectDetailsPageConstants.daySuffix")
                }
              />
            </div>
            <div>
              <BaseInput
                name="message"
                label={t("settingsPageConstants.notificationsMessage.title")}
                value={formData.message}
                onChange={handleInputChange}
                placeholder={inputPlaceHolder(
                  t("settingsPageConstants.notificationsMessage.title")
                )}
                labelClassName={labelClassName}
                className={inputClassName}
                type="textarea"
                rows={4}
                fullWidth
              />
            </div>
          </div>
        )}
      </div>
    </BaseModal>
  );
};

export default ProjectDetailsModal;
