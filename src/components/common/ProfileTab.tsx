"use client";

import React, { useState } from "react";
import { classNames } from "primereact/utils";
import BaseButton from "../base/BaseButton";
import { BackArrowIcon } from "@/assets/icons/CommonIcons";

export interface ProfileTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  component: React.ReactNode;
}

export interface BaseProfileTabProps {
  items: ProfileTabItem[];
  defaultActiveId?: string;
  onTabChange?: (itemId: string) => void;
  className?: string;
  sidebarClassName?: string;
  contentClassName?: string;
  backButton?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
  gap?: string;
}

export const ProfileTab: React.FC<BaseProfileTabProps> = ({
  items,
  defaultActiveId,
  onTabChange,
  className = "",
  sidebarClassName = "",
  contentClassName = "",
  backButton,
  gap = "gap-6",
}) => {
  const [activeId, setActiveId] = useState(
    defaultActiveId || items[0]?.id || ""
  );

  const handleTabClick = (itemId: string) => {
    setActiveId(itemId);
    onTabChange?.(itemId);
  };

  const activeItem = items.find((item) => item.id === activeId);

  return (
    <div className="w-full h-full">
      {backButton && (
        <div className="pb-4">
          <BaseButton
            onClick={backButton.onClick}
            startIcon={<BackArrowIcon />}
            className="flex bg-mintUltraLight text-obsidianBlack border-0 text-titleMid items-center gap-2 px-4 py-2 hover:bg-mintUltraLight"
          >
            <span className="font-medium">{backButton.label}</span>
          </BaseButton>
        </div>
      )}

      <div className={classNames("flex flex-col h-full bg-whitePrimary", className)}>
        <div className={classNames("flex flex-1 overflow-hidden", gap)}>
          <div
            className={classNames(
              "w-64 flex-shrink-0 overflow-y-auto bg-whitePrimary border rounded-lg",
              sidebarClassName
            )}
          >
            <nav className="py-4">
              <ul className="space-y-1 list-none p-0 m-0">
                {items.map((item) => (
                  <li key={item.id}>
                    <BaseButton
                      onClick={() => handleTabClick(item.id)}
                      className={classNames(
                        "w-full inline-flex items-start justify-start text-start px-4 py-3 gap-3 border-0 rounded-none transition-all",
                        activeId === item.id
                          ? "bg-deepTeal bg-opacity-5 text-deepTeal font-medium border-l-4"
                          : "text-obsidianBlack bg-whitePrimary hover:bg-deepTeal hover:bg-opacity-5"
                      )}
                    >
                      {item.icon && (
                        <span className="flex-shrink-0">{item.icon}</span>
                      )}
                      <span>{item.label}</span>
                    </BaseButton>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div
            className={classNames(
              "flex-1 overflow-y-auto bg-whitePrimary border rounded-lg",
              contentClassName
            )}
          >
            {activeItem?.component}
          </div>
        </div>
      </div>
    </div>
  );
};
