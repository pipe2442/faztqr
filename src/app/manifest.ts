import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FaztQR",
    short_name: "FaztQR",
    description: "Free permanent QR code generator",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f8fc",
    theme_color: "#1d4ed8",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }],
  };
}
