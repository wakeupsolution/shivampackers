"use client";

import { useEffect } from "react";

const conversionId = "AW-18021448667";
const conversionLabel = "65y0CNes1sCdENv3pZED";

export default function PhoneCallTracking() {
  useEffect(() => {
    const handleClick = (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const link = event.target.closest("a[href]");
      const href = link?.getAttribute("href")?.trim();

      if (!href || !/^tel:/i.test(href)) {
        return;
      }

      if (typeof window.dataLayer === "undefined") {
        window.dataLayer = [];
      } else if (!Array.isArray(window.dataLayer)) {
        console.error("Google Tag Manager dataLayer is not an array.");
        return;
      }

      window.dataLayer.push({
        event: "phone_call_click",
        phone_number: href.slice(4),
        conversion_id: conversionId,
        conversion_label: conversionLabel,
      });
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}
