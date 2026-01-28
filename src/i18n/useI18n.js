"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import { getDict, normalizeLang, tFromDict, getFromDict } from "./index";

export function useI18n() {
  const params = useParams();

  const raw = params?.lang;
  const lang = normalizeLang(
    typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : "en"
  );

  const dict = useMemo(() => getDict(lang), [lang]);

  const t = (key, fallback = "") => tFromDict(dict, key, fallback);
  const get = (key, fallback = undefined) => getFromDict(dict, key, fallback);

  return { lang, t, get, dict };
}
