"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { normalizeLang, SUPPORTED_LANGS } from "./index";

function setLangCookie(lang) {
    document.cookie = `lang=${lang}; path=/; max-age=31536000`;
}

export function useLang() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();

    const raw = params?.lang;
    const lang = normalizeLang(
        typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : "en"
    );

    const href = (path = "/") => {
        const p = path.startsWith("/") ? path : `/${path}`;
        return `/${lang}${p}`;
    };

    const switchLang = (nextLang) => {
        const l = normalizeLang(nextLang);
        setLangCookie(l);

        const newPath = pathname.replace(
            new RegExp(`^/(${SUPPORTED_LANGS.join("|")})(/|$)`),
            `/${l}$2`
        );

        router.push(newPath);
    };

    const push = (path) => router.push(href(path));

    return { lang, href, push, switchLang };
}
