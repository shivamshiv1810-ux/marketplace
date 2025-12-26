import React from "react";
import BaseButton from "./BaseButton";

interface BaseToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

const BaseToggle: React.FC<BaseToggleProps> = ({
  checked,
  onChange,
  disabled,
}) => (
  <BaseButton
    type="button"
    className={`relative ring-0 min-w-[48px] h-[24px] rounded-[8px] transition-colors duration-200 border-none focus:outline-none p-[0px] ${
      checked ? "bg-deepTeal" : "bg-lightGrayAlpha"
    } ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
    onClick={() => !disabled && onChange(!checked)}
    disabled={disabled}
  >
    <span
      className={`absolute left-[10px] top-[3px] w-[18px] h-[18px] rounded-[6px] bg-white shadow transition-transform duration-200 ${
        checked ? "translate-x-[15px]" : "translate-x-[-5px]"
      }`}
      aria-pressed={checked}
      aria-disabled={disabled}
    />
  </BaseButton>
);

export default BaseToggle;
