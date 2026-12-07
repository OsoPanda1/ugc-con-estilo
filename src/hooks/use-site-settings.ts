import { useEffect, useState } from "react";
import { cms, DEFAULT_SETTINGS, type SiteSettings } from "@/lib/cms-client";

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    if (!cms) return;
    let active = true;
    void Promise.resolve(cms.from("site_settings").select("value").eq("id", "main").maybeSingle())
      .then(({ data }) => {
        if (active && data?.value) setSettings({ ...DEFAULT_SETTINGS, ...data.value });
      })
      .catch(() => {
        // Keep the safe public defaults when the optional CMS is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  return settings;
}
