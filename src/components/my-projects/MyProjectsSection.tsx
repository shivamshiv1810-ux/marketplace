"use client";

import { useState } from "react";
import BaseTabs from "@/components/base/BaseTab";
import { commonLabels, notFound } from "@/components/constants/Common";
import { getTranslationSync } from "@/i18n/i18n";
import { useAppSelector } from "@/lib/store/hooks";
import { RootState } from "@/lib/store/store";
import BaseButton from "../base/BaseButton";
import ProjectCard, { ProjectCardProps } from "../project/ProjectCard";

export default function MyProjectsSection() {
  const t = (key: string) => getTranslationSync?.(key);
  const role = useAppSelector((state: RootState) => state.auth.role);

  const isBusinessUI = role === commonLabels?.businessRole;
  const isCustomerUI = role === commonLabels?.customerRole;
  const customerstatusTabs = [
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAll"),
      value: commonLabels.all,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardOpen"),
      value: commonLabels.open,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardInProgress"),
      value: commonLabels.inProgress,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardCompleted"),
      value: commonLabels.completed,
    },
  ];

  const businessStatusTabs = [
    {
      label: t?.("myProjectsPageConstants.myProjectsCardAll"),
      value: commonLabels.all,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardInProgress"),
      value: commonLabels.inProgress,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardPending"),
      value: commonLabels.pending,
    },
    {
      label: t?.("myProjectsPageConstants.myProjectsCardCompleted"),
      value: commonLabels.completed,
    },
  ];
  const customerProjects: ProjectCardProps[] = [
    {
      id: "1",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "In Progress",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
      timestamp: "Just now",
    },
    {
      id: "2",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Completed",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
      timestamp: "Just now",
    },
    {
      id: "3",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "In Progress",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
      timestamp: "Just now",
    },
    {
      id: "4",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Open",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
      timestamp: "Just now",
    },
    {
      id: "5",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Completed",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
      timestamp: "Just now",
    },
  ];

  const businessProjects: ProjectCardProps[] = [
    {
      id: "1",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "In Progress",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
    },
    {
      id: "2",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Pending",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
    },
    {
      id: "3",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Completed",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
    },
    {
      id: "4",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "Pending",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
    },
    {
      id: "5",
      title: "Kitchen Renovation",
      category: "Carpenter",
      status: "In Progress",
      description:
        "Want offers from moving help. The apartment is about 50 sqm and is located on the Grünerløkka on the 4th floor without a lift.",
      location: "Oslo",
    },
  ];

  const projects = isBusinessUI ? businessProjects : customerProjects;
  const statusTabs = isBusinessUI ? businessStatusTabs : customerstatusTabs;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeTabValue = statusTabs?.[activeIndex]?.value;

  const filteredProjects =
    activeTabValue === commonLabels?.all
      ? projects
      : projects?.filter((p) => p?.status === activeTabValue);
  return (
      <div
        className={`rounded-[16px] ${
          isBusinessUI
            ? "bg-white overflow-hidden shadow-[0px_8px_16px_0px_#108A0008]"
            : ""
        }`}
      >
        {isBusinessUI && (
          <div className="pb-0 p-[20px] border-0 border-b border-solid border-obsidianBlack border-opacity-5 bg-white">
            <BaseTabs
              tabs={businessStatusTabs?.map((t) => t?.label)}
              activeIndex={activeIndex}
              onChange={setActiveIndex}
            />
          </div>
        )}
        <div className="flex min-h-[80vh] flex-col md:flex-row gap-[16px]">
          {isCustomerUI && (
            <div className="bg-white rounded-[16px] md:pt-[16px] px-[16px] md:px-[0px] flex md:block">
              <div className="flex md:block gap-2 overflow-x-auto md:overflow-visible shadow-[0px_8px_16px_0px_#108A0008]">
                {customerstatusTabs?.map((tab, index) => (
                  <BaseButton
                    key={tab?.value}
                    onClick={() => setActiveIndex(index)}
                    className={`shrink-0 md:w-full border-0 !justify-start px-[10px] xs:px-[10px] sm:px-[20px] py-[16px] md:px-[30px] rounded-none text-textSm font-light transition-all xl:leading-[100%] xl:tracking-[0.3px] space-y-[1px] ${
                      activeIndex === index
                        ? "bg-deepTeal bg-opacity-[0.03] text-deepTeal border-solid border-b-4 md:border-b-0 md:border-l-4 border-deepTeal"
                        : "text-obsidianBlack bg-white"
                    }`}
                  >
                    {tab?.label}
                  </BaseButton>
                ))}
              </div>
            </div>
          )}

          <div
            className={`bg-white w-full ${
              isCustomerUI ? "rounded-[16px] p-[24px]" : "py-[24px] px-[20px]"
            }`}
          >
            {filteredProjects?.length === 0 ? (
              <div className="text-center text-textMd font-medium py-10">
                {notFound?.dataNotFound}
              </div>
            ) : (
              <div>
                {filteredProjects?.map((project, index) => (
                  <ProjectCard
                    key={project?.id}
                    title={project?.title}
                    category={project?.category}
                    description={project?.description}
                    location={project?.location}
                    timestamp={project?.timestamp}
                    status={project?.status}
                    isLast={index === filteredProjects?.length - 1}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
