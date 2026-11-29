import type { MetadataRoute } from "next";

import { PRODUCT_NAME } from "@/lib/branding";
import { DEFAULT_BRAND_COLOR } from "@/lib/brand-color";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#f3f4f8",
    description: `Send documents for signature and track them to completion with ${PRODUCT_NAME}.`,
    display: "standalone",
    icons: [
      { purpose: "any", sizes: "any", src: "/icon.svg", type: "image/svg+xml" },
    ],
    name: PRODUCT_NAME,
    short_name: PRODUCT_NAME,
    start_url: "/",
    theme_color: DEFAULT_BRAND_COLOR,
  };
}
