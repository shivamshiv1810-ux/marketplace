"use client";

import { LocationIcon } from "@/assets/icons/CommonIcons";
import React from "react";
import { commonLabels } from "../constants/Common";

export interface ProjectCardProps {
  id?: string;
  title: string;
  category: string;
  description: string;
  location: string;
  timestamp?: string;
  isLast?: boolean;
  status?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  category,
  description,
  location,
  timestamp,
  isLast = false,
  status
}) => {
   const getStatusColor = (status?: string) => {
    if (status === commonLabels?.open || status === commonLabels?.pending) {
      return "bg-goldenYellow bg-opacity-10 text-saffronYellow";
    }

    if (status === commonLabels?.inProgress) {
      return "bg-vividBlue bg-opacity-10 text-vividBlue";
    }

    return "bg-emrladGreen bg-opacity-10 text-emrladGreen";
  };

  return (
    <div
      className={`${
        isLast
          ? ""
          : "border-solid border-0 border-b border-obsidianBlack border-opacity-5"
      } cursor-pointer transition-colors duration-300 ease-in-out hover:bg-deepTeal hover:bg-opacity-5 pt-[24px] px-[10px] sm:px-[16px] pb-[20px]`}
    >
      <div className="flex flex-col">
        <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-[5px]">
          <div className="flex gap-[10px] flex-wrap">
            <h3 className="text-obsidianBlack text-textMd font-light xl:leading-[100%] xl:tracking-[0px]">
              {title}
            </h3>
            <p
              className={`inline-flex items-center justify-center px-[8px] py-[2px] rounded-[6px] text-mini xl:leading-[100%] xl:tracking-[0px] font-medium ${getStatusColor(status)}`}
            >
              {status}
            </p>
          </div>
          <p className="text-obsidianBlack text-textSm text-opacity-70 font-light xl:leading-[100%] xl:tracking-[0px]">
            {timestamp}
          </p>
        </div>
        <p className="text-obsidianBlack text-textSm text-opacity-70 mt-[5px] mb-[6px] font-light xl:leading-[100%] xl:tracking-[0px]">
          {category}
        </p>
        <p className="max-w-[540px] text-obsidianBlack text-textSm text-opacity-50 font-light xl:leading-[100%] xl:tracking-[0px]">
          {description}
        </p>
        <p className="mt-[10px] flex items-center gap-[6px]">
          <LocationIcon />{" "}
          <span className="text-obsidianBlack text-textSm text-opacity-30 font-light xl:leading-[12px] xl:tracking-[0%]">
            {" "}
            {location}
          </span>
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
