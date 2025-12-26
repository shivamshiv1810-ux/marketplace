"use client";

import React, { useEffect, useRef } from "react";
import { useAppDispatch } from "@/lib/store/hooks";
import { clearError } from "@/lib/store/slices/authSlice";

interface BaseErrorMessageProps {
  error: string | null;
  className?: string;
  containerClassName?: string;
}

const BaseErrorMessage: React.FC<BaseErrorMessageProps> = ({
  error,
  className = "text-red-600 text-mini font-light",
  containerClassName = "mb-[5px]",
}) => {
  const dispatch = useAppDispatch();
  const dispatchRef = useRef(dispatch);

  useEffect(() => {
    dispatchRef.current = dispatch;
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatchRef.current(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  if (!error) return null;

  return (
    <div className={containerClassName}>
      <p className={className}>{error}</p>
    </div>
  );
};

export default BaseErrorMessage;
