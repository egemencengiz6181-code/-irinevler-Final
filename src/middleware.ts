import createIntlMiddleware from "next-intl/middleware";
import { locales, localePrefix } from "./config/locales";

export default createIntlMiddleware({
  defaultLocale: "tr",
  locales,
  localePrefix,
  localeDetection: false,
});

export const config = {
  // Tüm sayfa isteklerini yakala (api, _next ve statik dosyalar hariç).
  // Böylece /blog, /contact gibi öneksiz adresler /tr/... adresine yönlenir.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
