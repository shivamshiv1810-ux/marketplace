"use client";
import React, { useState } from "react";
import ProjectCard, { ProjectCardProps } from "./ProjectCard";
import { getTranslationSync } from "@/i18n/i18n";
import BaseInput from "../base/BaseInput";
import { SearchIcon } from "@/assets/icons/CommonIcons";
import ProjectDetailsModal from "./ProjectDetailsModal";

const t = (key: string, params?: Record<string, string>) => {
  return getTranslationSync(key, params);
};

const mockProjects: ProjectCardProps[] = [
  {
    id: "1",
    title: "Kjøkkenrenovering",
    category: "Snekker",
    description:
      "Ønsker tilbud fra flyttehjelp. Leiligheten er ca. 50 kvm og ligger på Grünerløkka i 4. etasje uten heis.",
    location: "Oslo",
    timestamp: "Akkurat nå",
  },
  {
    id: "2",
    title: "Kjøkkenrenovering",
    category: "Snekker",
    description:
      "Ønsker tilbud fra flyttehjelp. Leiligheten er ca. 50 kvm og ligger på Grünerløkka i 4. etasje uten heis.",
    location: "Oslo",
    timestamp: "For 2 dager siden",
  },
  {
    id: "3",
    title: "Kjøkkenrenovering",
    category: "Snekker",
    description:
      "Ønsker tilbud fra flyttehjelp. Leiligheten er ca. 50 kvm og ligger på Grünerløkka i 4. etasje uten heis.",
    location: "Oslo",
    timestamp: "For 3 dager siden",
  },
  {
    id: "4",
    title: "Kjøkkenrenovering",
    category: "Snekker",
    description:
      "Ønsker tilbud fra flyttehjelp. Leiligheten er ca. 50 kvm og ligger på Grünerløkka i 4. etasje uten heis.",
    location: "Oslo",
    timestamp: "15. des. 2025",
  },
  {
    id: "5",
    title: "Kjøkkenrenovering",
    category: "Snekker",
    description:
      "Ønsker tilbud fra flyttehjelp. Leiligheten er ca. 50 kvm og ligger på Grünerløkka i 4. etasje uten heis.",
    location: "Oslo",
    timestamp: "14. des. 2025",
  },
];

interface BrowseProjectsSectionProps {
  projects?: ProjectCardProps[];
}

const BrowseProjectsSection: React.FC<BrowseProjectsSectionProps> = ({
  projects = mockProjects,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] =
    useState<ProjectCardProps | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleProjectClick = (project: ProjectCardProps) => {
    setSelectedProject(project);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedProject(null);
  };

  return (
    <>
      <div className="flex-1 bg-white rounded-t-[16px] pt-[10px] sm:pt-[14px]">
        <h2 className="text-obsidianBlack text-textBase font-light px-[10px] sm:px-[16px] xl:leading-[100%] xl:tracking-[0px]">
          {t("projectsPageConstants.browseProjects")}
        </h2>
        <div className="mt-[10px] mb-[5px] px-[10px] sm:px-[16px]">
          <BaseInput
            name="search"
            placeholder={t("projectsPageConstants.search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<SearchIcon />}
            className="pl-[32px] border-[2px] focus:ring-0 border-obsidianBlack border-opacity-5 rounded-[8px] py-[12px] text-obsidianBlack text-textSm font-light placeholder:text-obsidianBlack placeholder:text-opacity-40 placeholder:text-textSm placeholder:font-light xl:tracking-[100%] xl:leading-[0px]"
            fullWidth
          />
        </div>
        <div>
          {projects?.map((project, index) => (
            <div key={project?.id} onClick={() => handleProjectClick(project)}>
              <ProjectCard
                id={project?.id}
                title={project?.title}
                category={project?.category}
                description={project?.description}
                location={project?.location}
                timestamp={project?.timestamp}
                isLast={index === projects?.length - 1}
              />
            </div>
          ))}
        </div>
      </div>
      <ProjectDetailsModal
        visible={isModalVisible}
        onHide={handleCloseModal}
        project={selectedProject}
      />
    </>
  );
};

export default BrowseProjectsSection;
