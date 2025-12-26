import no from "./no.json";
import { translationParamRegex } from "../components/constants/Validation";

const translations = no;

export function getTranslationSync(
  key: string,
  params?: Record<string, string>
): string {
  const keys = key.split(".");
  const value = keys.reduce<unknown>((obj, key) => {
    if (obj && typeof obj === "object" && key in obj && !Array.isArray(obj)) {
      return (obj as Record<string, unknown>)[key];
    }
    return undefined;
  }, translations);

  if (typeof value !== "string") {
    return key;
  }

  if (params) {
    return value.replace(translationParamRegex, (match, paramKey) => {
      return params[paramKey] || match;
    });
  }

  return value;
}

interface I18nOptions {
  defaultValue?: string;
  [key: string]: string | undefined;
}

const i18n = {
  t: (key: string, options?: I18nOptions): string => {
    const { defaultValue, ...params } = options || {};

    const cleanParams: Record<string, string> = {};
    if (params) {
      Object.keys(params).forEach((key) => {
        if (params[key] !== undefined) {
          cleanParams[key] = params[key] as string;
        }
      });
    }

    const translated = getTranslationSync(
      key,
      Object.keys(cleanParams).length > 0 ? cleanParams : undefined
    );

    if (translated === key && defaultValue) {
      if (Object.keys(cleanParams).length > 0) {
        return defaultValue.replace(
          translationParamRegex,
          (match, paramKey) => {
            return cleanParams[paramKey] || match;
          }
        );
      }
      return defaultValue;
    }

    return translated;
  },
};

export default i18n;
