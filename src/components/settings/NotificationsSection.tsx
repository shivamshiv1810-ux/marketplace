"use client";

import { useState } from "react";
import BaseToggle from "@/components/base/BaseToggle";
import { getTranslationSync } from "@/i18n/i18n";

const NotificationsSection = () => {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  const notifications = [
    {
      key: "offer",
      titleKey: "settingsPageConstants.notificationsOffer.title",
      descriptionKey: "settingsPageConstants.notificationsOffer.description",
      defaultChecked: false,
    },
    {
      key: "message",
      titleKey: "settingsPageConstants.notificationsMessage.title",
      descriptionKey: "settingsPageConstants.notificationsMessage.description",
      defaultChecked: true,
    },
    {
      key: "projectCompleted",
      titleKey: "settingsPageConstants.notificationsProjectCompleted.title",
      descriptionKey:
        "settingsPageConstants.notificationsProjectCompleted.description",
      defaultChecked: true,
    },
  ];

  const [notificationStates, setNotificationStates] = useState<
    Record<string, boolean>
  >(
    notifications.reduce((acc, notification) => {
      acc[notification.key] = notification.defaultChecked;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const handleToggleChange = (key: string, checked: boolean) => {
    setNotificationStates((prev) => ({
      ...prev,
      [key]: checked,
    }));
  };

  return (
    <div className="flex flex-col bg-white rounded-[16px] px-[24px] py-[16px]">
      <h2 className="text-obsidianBlack text-opacity-40 text-textSm font-light mb-[16px] xl:leading-[100%] xl:tracking-[0px]">
        {t("settingsPageConstants.notifications")}
      </h2>

      <div className="mx-[-24px]">
        <hr className="border-0 border-b border-solid border-graySoft border-opacity-50" />
      </div>

      <div className="space-y-[20px] mt-[20px]">
        {notifications?.map((notification) => (
          <div
            key={notification?.key}
            className="flex items-start justify-between gap-[10px] border-0 border-b border-solid border-graySoft border-opacity-50 last:border-b-0 pb-[20px] last:pb-0"
          >
            <div className="flex-1">
              <p className="text-obsidianBlack text-textBase font-light mb-[2px] xl:leading-[100%] xl:tracking-[0px]">
                {t(notification?.titleKey)}
              </p>
              <p className="text-stoneGray text-textSm font-light xl:leading-[20px] xl:tracking-[0%]">
                {t(notification?.descriptionKey)}
              </p>
            </div>
            <div className="flex-shrink-0">
              <BaseToggle
                checked={notificationStates[notification?.key]}
                onChange={(checked) =>
                  handleToggleChange(notification?.key, checked)
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsSection;
