import BaseButton from '../base/BaseButton';
import Image, { StaticImageData } from 'next/image';
import { getTranslationSync } from '@/i18n/i18n';
import { commonLabels } from '../constants/Common';
import Link from 'next/link';
import { routePath } from '../constants/RoutePath';

interface BaseCardProps {
  id?: number | string;
  image?: string | StaticImageData;
  title?: string;
  category?: string;
  date?: string;
  status?: string;
}

export default function DashboardCard({
  id,
  image,
  title,
  category,
  date,
  status,
}: BaseCardProps) {
  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  const statusColor =
    status === commonLabels.open
      ? 'bg-white/95 text-emrladGreen'
      : status === commonLabels.inProgress
      ? 'bg-white/95 text-vividBlue'
      : 'bg-white/95 text-obsidianBlack text-opacity-70';

  return (
    <div key={id} className="bg-white">
      {image && (
        <div className="relative rounded-t-2xl w-full">
          <Image
            src={image}
            alt={title || t('dashboardCardConstants.dashboardNoProjectImageAlt')}
            className="border-0 w-full h-auto object-cover"
            unoptimized
          />
          {status && (
            <div
              className={`absolute top-[12px] right-[12px] px-[12px] py-[4px] text-textSm font-light rounded-[14px] xl:leading-[100%] xl:tracking-[0px] ${statusColor}`}
            >
              {status}
            </div>
          )}
        </div>
      )}
      <div className="p-5 rounded-2xl border-2 border-solid border-softGray border-opacity-40 rounded-t-0 rounded-t-none border-t-0 -mt-[4px]">
        <p className="text-textMd text-obsidianBlack mb-[3px] xl:leading-[100%] xl:tracking-[0px]">{title}</p>

        <p className="text-obsidianBlack text-opacity-70 font-light mb-[18px] xl:leading-[100%] xl:tracking-[0px]">
          {category}
        </p>

        <div className="flex justify-between items-center flex-wrap gap-[12px]">
          <p className="text-obsidianBlack text-opacity-40 text-mini xl:leading-[100%] xl:tracking-[0px]">
            {t('dashboardCardConstants.dashboardCardDatePosted')} {date}
          </p>

          <Link href={routePath.project(String(id))}>
            <BaseButton className="bg-deepTeal/10 text-deepTeal border-none px-[31px] py-[10px] font-medium text-sm rounded-lg">
              {t("dashboardCardConstants.dashboardCardButtonText")}
            </BaseButton>
          </Link>
        </div>
      </div>
    </div>
  );
}