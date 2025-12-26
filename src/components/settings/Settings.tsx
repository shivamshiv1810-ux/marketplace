"use client";

import ChangePasswordSection from "./ChangePasswordSection";
import NotificationsSection from "./NotificationsSection";

const Settings = () => {
  return (
    <div className="w-full space-y-[20px]">
      <NotificationsSection />
      <ChangePasswordSection />
    </div>
  );
};

export default Settings;
