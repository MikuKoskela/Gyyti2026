import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PrivacyNotice } from "@/components/PrivacyNotice";
import { detectLang, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy and cookies — Gyyti" },
      {
        name: "description",
        content: "Gyyti's privacy and cookie notice for the website, contact form and ride search.",
      },
      { property: "og:title", content: "Privacy and cookies — Gyyti" },
      {
        property: "og:description",
        content: "Gyyti's privacy and cookie notice for the website, contact form and ride search.",
      },
      { property: "og:url", content: "https://gyyti.com/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://gyyti.com/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const [lang, setLang] = useState<Lang>("fi");

  useEffect(() => {
    const detectedLang = detectLang();
    setLang(detectedLang);
    document.documentElement.lang = detectedLang;
  }, []);

  return <PrivacyNotice lang={lang} />;
}
