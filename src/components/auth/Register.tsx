"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import BaseInput from "@/components/base/BaseInput";
import BaseButton from "@/components/base/BaseButton";
import { register } from "@/lib/api/AuthApi";
import {
  emailRegex,
  inputPlaceHolder,
  phoneRegex,
  validationMessages,
} from "@/components/constants/Validation";
import { routePath } from "@/components/constants/RoutePath";
import {
  InputFieldMailIcon,
  InputFieldUserIcon,
  InputFieldBusinessIcon,
  InputFieldPhoneIcon,
  HowItWorksArrowRightIcon,
} from "@/assets/icons/CommonIcons";
import AuthBannerImage from "@/assets/images/auth_banner_image.png";
import Image from "next/image";
import { getTranslationSync } from "@/i18n/i18n";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { selectIsBusiness } from "@/lib/store/slices/authSlice";
import BaseErrorMessage from "@/components/base/BaseErrorMessage";
import { useState } from "react";
import BaseModal from "@/components/base/BaseModal";
import { norwayAreas, serviceCategories } from "../constants/HomePage";

export interface ServiceCategory {
  id: string;
  label: string;
}
export interface Area {
  id: string;
  label: string;
}

const Register = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const isBusiness = useAppSelector(selectIsBusiness);

  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showNextModal, setShowNextModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);

  const t = (key: string, params?: Record<string, string>) => {
    return getTranslationSync(key, params);
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      businessName: "",
      email: "",
      fullName: "",
      phoneNumber: "",
    },

    validationSchema: Yup.object({
      name: isBusiness
        ? Yup.string()
        : Yup.string().required(
            validationMessages.required(t("registerLabel.name"))
          ),

      businessName: isBusiness
        ? Yup.string().required(
            validationMessages.required(t("registerLabel.businessName"))
          )
        : Yup.string(),

      email: Yup.string()
        .required(validationMessages.required(t("logInLabel.email")))
        .matches(emailRegex, validationMessages.format(t("logInLabel.email"))),

      fullName: Yup.string().required(
        validationMessages.required(
          t("createProjectPageConstants.contactDetailsPageConstants.fullName")
        )
      ),
      phoneNumber: Yup.string()
        .required(validationMessages.required(t("registerLabel.phoneNumber")))
        .matches(
          phoneRegex,
          validationMessages.phoneNumber(t("registerLabel.phoneNumber"))
        ),
    }),

    onSubmit: () => {
      setShowServiceModal(true);
    },
  });

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  const handleAreaSelect = (areaId: string) => {
    setSelectedAreas((prev) => {
      if (prev.includes(areaId)) {
        return prev.filter((id) => id !== areaId);
      } else {
        return [...prev, areaId];
      }
    });
  };

  const handleNext = () => {
    if (selectedServices.length > 0) {
      setShowServiceModal(false);
      setShowNextModal(true);
    }
  };

  const handleBackToService = () => {
    setShowNextModal(false);
    setShowServiceModal(true);
  };

  const handleServiceModalCancel = () => {
    setShowServiceModal(false);
    setShowCancelModal(true);
  };

  const handleServiceModalClose = () => {
    setShowServiceModal(false);
    setShowCancelModal(true);
  };

  const handleAreaModalClose = () => {
    setShowNextModal(false);
    setShowCancelModal(true);
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    setSelectedServices([]);
    setSelectedAreas([]);
  };

  const handleDontCancel = () => {
    setShowCancelModal(false);
    setShowServiceModal(true);
  };

  const handleFinalSubmit = () => {
    dispatch(
      register({
        formData: isBusiness
          ? {
              businessName: formik.values.businessName,
              email: formik.values.email,
              fullName: formik.values.fullName,
              phoneNumber: formik.values.phoneNumber,
              selectedAreas,
              selectedServices,
            }
          : {
              name: formik.values.name,
              email: formik.values.email,
              fullName: formik.values.fullName,
              phoneNumber: formik.values.phoneNumber,
              selectedServices,
              selectedAreas,
            },
        navigate: (path: string = routePath.createPassword) =>
          router.push(path),
      })
    );
    setShowNextModal(false);
    setSelectedServices([]);
    setSelectedAreas([]);
  };

  const labelClassName =
    "text-stoneGray text-textSm mb-[4px] xl:leading-[20px] space-y-[12px] xl:tracking-[0%]";
  const className =
    "font-light text-textBase px-[38px] text-obsidianBlack rounded-[8px] py-[12px] border border-lightGrayGamma focus:ring-0 placeholder:text-obsidianBlack placeholder:text-opacity-30 placeholder:text-textSm placeholder:font-light xl:placeholder:[line-height:20px] xl:placeholder:tracking-[0%] xl:leading-[20px] xl:tracking-[0%]";

  return (
    <div className="bg-cyanGradient rounded-[16px] md:min-h-screen flex flex-col justify-center items-center">
      <div className="max-w-container mx-auto flex items-center justify-center px-2 lg-px-[20px] py-10 lg:justify-between figmascreen:gap-[150px] widescreen:gap-[240px] gap-[40px]">
        <div className="hidden lg:flex items-center justify-center xl:px-[70px] desktop:px-[100px] desktop:py-[30px] figmascreen::pl-[171px] figmascreen:pt-[166px] figmascreen:pb-[122px]">
          <Image
            src={AuthBannerImage}
            alt={t("logInPageConstants.authPageImageAlt")}
            className=""
          />
        </div>
        <div className="flex flex-col items-center justify-center xl:px-[50px] desktop:py-[35px] desktop:px-[70px] figmascreen:py-[110px] figmascreen:pr-[101px]">
          <div className="bg-white px-[30px] py-[30px] rounded-[16px] xl:min-w-[400px] desktop:min-w-[460px]">
            <div className="mb-[30px]">
              <p className="text-textMd md:text-titleMid text-obsidianBlack font-bold mb-[24px] xl:leading-[100%] xl:tracking-[-1px]">
                {t("logInPageConstants.logo")}
              </p>
              <p className="text-textLg md:text-titleXxlPlusPlus text-obsidianBlack font-bold mb-[3px] xl:leading-[40px] space-y-[12px] xl:tracking-[-2%]">
                {isBusiness
                  ? t("logInPageConstants.registerAsProfessional")
                  : t("registerPageConstants.createYourAccount")}
              </p>
              <p className="text-textSm text-obsidianBlack text-opacity-50 xl:leading-[20px] space-y-3 xl:tracking-[0%]">
                {t("registerPageConstants.enterYourDetailsToCreateAnAccount")}
              </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-[24px]">
              {isBusiness ? (
                <BaseInput
                  label={t("registerLabel.businessName")}
                  name="businessName"
                  type="text"
                  placeholder={inputPlaceHolder(
                    t("registerLabel.businessName")
                  )}
                  icon={<InputFieldBusinessIcon />}
                  onChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  value={formik.values.businessName}
                  error={formik.errors.businessName}
                  touched={formik.touched.businessName}
                  disabled={loading}
                  fullWidth
                  labelClassName={labelClassName}
                  className={className}
                />
              ) : (
                <BaseInput
                  label={t("registerLabel.name")}
                  name="name"
                  type="text"
                  placeholder={inputPlaceHolder(t("registerLabel.name"))}
                  icon={<InputFieldUserIcon />}
                  onChange={formik.handleChange}
                  handleBlur={formik.handleBlur}
                  value={formik.values.name}
                  error={formik.errors.name}
                  touched={formik.touched.name}
                  disabled={loading}
                  fullWidth
                  labelClassName={labelClassName}
                  className={className}
                />
              )}
              <BaseInput
                label={t("logInLabel.email")}
                name="email"
                type="email"
                placeholder={inputPlaceHolder(t("logInLabel.email"))}
                icon={<InputFieldMailIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.email}
                error={formik.errors.email}
                touched={formik.touched.email}
                disabled={loading}
                fullWidth
                labelClassName={labelClassName}
                className={className}
              />
              <BaseInput
                label={t(
                  "createProjectPageConstants.contactDetailsPageConstants.fullName"
                )}
                name="fullName"
                type="text"
                placeholder={inputPlaceHolder(
                  t(
                    "createProjectPageConstants.contactDetailsPageConstants.fullName"
                  )
                )}
                icon={<InputFieldUserIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.fullName}
                error={formik.errors.fullName}
                touched={formik.touched.fullName}
                disabled={loading}
                fullWidth
                labelClassName={labelClassName}
                className={className}
              />
              <BaseInput
                label={t("registerLabel.phoneNumber")}
                name="phoneNumber"
                type="number"
                placeholder={inputPlaceHolder(t("registerLabel.phoneNumber"))}
                icon={<InputFieldPhoneIcon />}
                onChange={formik.handleChange}
                handleBlur={formik.handleBlur}
                value={formik.values.phoneNumber}
                error={formik.errors.phoneNumber}
                touched={formik.touched.phoneNumber}
                disabled={loading}
                fullWidth
                labelClassName={labelClassName}
                className={className}
              />
              <BaseErrorMessage error={error} />
              <BaseButton
                type="submit"
                disabled={loading}
                loader={loading}
                className="w-full mt-[25px] bg-deepTeal text-white rounded-lg border-0 py-[13px] font-medium text-textBase xl:leading-[24px] xl:tracking-[0px]"
                label={t("logInPageConstants.registerNow")}
              />
            </form>
          </div>
          <div className="flex justify-center items-center mt-[24px] gap-[6px]">
            <p className="text-charcoalBlack font-light text-opacity-50 text-textSm xl:leading-[20px] space-y-[12px] xl:tracking-[0%]">
              {t("registerPageConstants.alreadyHaveAnAccount")}
            </p>
            <BaseButton
              onClick={() => router.push(routePath.logIn)}
              className="text-obsidianBlack text-textSm font-medium bg-transparent border-none focus:ring-0 p-0 text-base xl:leading-[20px] space-y-[12px] xl:tracking-[0%]"
              label={t("logInPageConstants.logIn")}
            />
          </div>
        </div>
      </div>

      <BaseModal
        visible={showServiceModal}
        onHide={handleServiceModalClose}
        header={t("registerLabel.selectServiceCategories")}
        maxWidth="600px"
        contentClassName="py-4 px-6"
        footerClassName="py-4 px-6"
        headerClassName="py-4 px-6 text-lg font-semibold"
        footer={
          <div className="flex gap-[12px] justify-between">
            <BaseButton
              label={t("commonConstants.cancel")}
              onClick={handleServiceModalCancel}
              className="bg-transparent text-obsidianBlack border border-lightGrayGamma rounded-lg px-6 py-2"
            />
            <BaseButton
              label={t("commonConstants.next")}
              onClick={handleNext}
              endIcon={<HowItWorksArrowRightIcon />}
              disabled={selectedServices.length === 0}
              className="bg-deepTeal text-white rounded-lg border-0 px-6 py-2 font-medium disabled:opacity-50"
            />
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {serviceCategories?.map((service) => (
            <BaseButton
              key={service.id}
              onClick={() => handleServiceSelect(service.id)}
              className={`px-10 py-4 rounded-lg border-2 text-center font-medium transition-all ${
                selectedServices.includes(service.id)
                  ? "border-deepTeal bg-deepTeal bg-opacity-5 text-deepTeal"
                  : "border-lightGrayGamma bg-white text-obsidianBlack hover:border-deepTeal hover:border-opacity-50"
              }`}
            >
              {service.label}
            </BaseButton>
          ))}
        </div>
      </BaseModal>

      <BaseModal
        visible={showNextModal}
        onHide={handleAreaModalClose}
        header={t("registerLabel.selectServiceAreas")}
        maxWidth="600px"
        contentClassName="py-4 px-6"
        footerClassName="py-4 px-6"
        headerClassName="py-4 px-6 text-lg font-semibold"
        footer={
          <div className="flex gap-[12px] justify-between">
            <BaseButton
              label={t("commonConstants.back")}
              onClick={handleBackToService}
              className="bg-transparent text-obsidianBlack border border-lightGrayGamma rounded-lg px-6 py-2"
            />
            <BaseButton
              label={t("commonConstants.submit")}
              onClick={handleFinalSubmit}
              disabled={selectedAreas.length === 0 || loading}
              loader={loading}
              className="bg-deepTeal text-white rounded-lg border-0 px-6 py-2 font-medium disabled:opacity-50"
            />
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {norwayAreas?.map((area) => (
            <BaseButton
              key={area.id}
              onClick={() => handleAreaSelect(area.id)}
              className={`px-10 py-4 rounded-lg border-2 text-center font-medium transition-all ${
                selectedAreas.includes(area.id)
                  ? "border-deepTeal bg-deepTeal bg-opacity-5 text-deepTeal"
                  : "border-lightGrayGamma bg-white text-obsidianBlack hover:border-deepTeal hover:border-opacity-50"
              }`}
            >
              {area.label}
            </BaseButton>
          ))}
        </div>
      </BaseModal>

      <BaseModal
        visible={showCancelModal}
        onHide={handleConfirmCancel}
        header={t("registerLabel.cancelRegistration")}
        maxWidth="500px"
        contentClassName="py-4 px-6"
        footerClassName="py-4 px-6"
        headerClassName="py-4 px-6 text-lg font-semibold"
        footer={
          <div className="flex gap-[12px] justify-between">
            <BaseButton
              label={t("registerLabel.noContinue")}
              onClick={handleDontCancel}
              className="bg-deepTeal text-white rounded-lg border-0 px-6 py-2 font-medium"
            />
            <BaseButton
              label={t("registerLabel.login")}
              onClick={() => {
                router.push(routePath.logIn);
              }}
              className="bg-whitePrimary text-bluePrimary rounded-lg border-0 px-6 py-2 font-medium"
            />
            <BaseButton
              label={t("registerLabel.yesCancel")}
              onClick={handleConfirmCancel}
              className="bg-transparent text-redPrimary border border-redPrimary rounded-lg px-6 py-2 font-medium hover:bg-red-50"
            />
          </div>
        }
      >
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-obsidianBlack">
            {t("registerLabel.doYouWantToCancel")}
          </h3>
          <p className="text-textSm text-obsidianBlack text-opacity-70">
            {t("registerLabel.areYouSure")}
          </p>
        </div>
      </BaseModal>
    </div>
  );
};

export default Register;
