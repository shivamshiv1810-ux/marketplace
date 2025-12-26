"use client";

import React from "react";
import { InputText } from "primereact/inputtext";
import { nonDigitsRegex, onlySingleDigitRegex } from "../constants/Validation";

interface BaseOTPInputProps {
  length: number;
  otp: string[];
  setOtp: (otp: string[]) => void;
  className?: string;
}

export default function BaseOTPInput({
  length,
  otp,
  setOtp,
  className,
}: Readonly<BaseOTPInputProps>) {

  const focusInput = (id: string) => {
    (document.getElementById(id) as HTMLInputElement | null)?.focus?.();
  };

  const handleChange = (value: string, index: number) => {
    if (value === "") {
      const updated = [...otp];
      updated[index] = "";
      setOtp(updated);
      return;
    }

    if (!onlySingleDigitRegex.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (index < length - 1) {
      focusInput(`otp-${index + 1}`);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    const key = e.key;

    if (key === "Backspace") {
      e.preventDefault();
      const updated = [...otp];
      if (updated[index]) {
        updated[index] = "";
        setOtp(updated);
      } else if (index > 0) {
        updated[index - 1] = "";
        setOtp(updated);
        focusInput(`otp-${index - 1}`);
      }
      return;
    }

    if (key === "ArrowLeft" && index > 0) {
      focusInput(`otp-${index - 1}`);
    }

    if (key === "ArrowRight" && index < length - 1) {
      focusInput(`otp-${index + 1}`);
    }
  };

  const handlePaste = (e?: React.ClipboardEvent<HTMLInputElement>) => {
    if (!e) return;

    e.preventDefault?.();

    const pasteData = e.clipboardData
      ?.getData?.("text")
      ?.replace?.(nonDigitsRegex, "")
      ?.slice?.(0, length);

    if (!pasteData) return;

    const updated = [...otp];

    pasteData?.split?.("")?.forEach?.((digit, i) => {
      updated[i] = digit;
    });

    setOtp(updated);

    const lastIndex = pasteData.length - 1;
    if (lastIndex >= 0) focusInput(`otp-${lastIndex}`);
  };

  return (
    <div className="flex gap-2">
      {otp?.map?.((digit, index) => (
        <InputText
          key={index}
          id={`otp-${index}`}
          maxLength={1}
          placeholder="-"
          value={digit}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={(e) => handlePaste(e)}
          onChange={(e) => handleChange(e.target?.value, index)}
          className={className}
        />
      ))}
    </div>
  );
}
