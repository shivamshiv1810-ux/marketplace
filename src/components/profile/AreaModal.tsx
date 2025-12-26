"use client";
import React, { useState } from "react";
import Chip from "../project/Chip";
import SelectItem from "./SelectItem";
import { norwayAreas } from "../constants/HomePage";
import BaseButton from "../base/BaseButton";
import { CreateProjectPlusIcon } from "@/assets/icons/CommonIcons";
import { getTranslationSync } from "@/i18n/i18n";

type AreaModalProps = {
  value: string[];
  onChange: (areas: string[]) => void;
};
function AreaModal({ value, onChange }: AreaModalProps) {
  const [showModal, setShowModal] = useState(false);

  const handleSelectArea = (area: string) => {
    if (!value.includes(area)) {
      onChange([...value, area]);
    }
    setShowModal(false);
  };

  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };
  return (
    <div className="mt-[16px]">
      <div className="flex flex-wrap gap-[6px] mb-[6px]">
        {value?.map((service) => (
          <Chip key={service} label={service} color="orangeAccent" />
        ))}
      </div>
      <SelectItem
        visible={showModal}
        title={t("profilePageConstants.selectArea")}
        items={norwayAreas?.map((item) => item.label)}
        selected={value}
        onSelect={handleSelectArea}
        onHide={() => setShowModal(false)}
      />
      <BaseButton
        label={t("profilePageConstants.addArea")}
        startIcon={<CreateProjectPlusIcon />}
        onClick={() => setShowModal(true)}
        className="border border-obsidianBlack border-opacity-10 bg-white text-obsidianBlack pl-[5px] pr-[10px] py-[5px] text-opacity-50 rounded-[8px]"
      />
    </div>
  );
}

export default AreaModal;
