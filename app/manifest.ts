import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kite",
    short_name: "Kite",
    description: "A lightweight Gmail desktop client.",
    start_url: "/",
    display: "standalone",
    background_color: "#080A0D",
    theme_color: "#2588F5",

    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}