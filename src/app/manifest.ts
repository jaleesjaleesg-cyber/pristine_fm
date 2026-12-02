import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pristine FM – K9 & Security Services",
    short_name: "Pristine FM",
    description: "K9 security dog units, manned guarding and fire safety cover across the UK.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a111d",
    theme_color: "#0a111d",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
