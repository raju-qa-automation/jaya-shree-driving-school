import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Jaya Shree Driving School", short_name: "Jaya Shree", description: "Driving lessons in Visakhapatnam", start_url: "/", display: "standalone", background_color: "#fffdf8", theme_color: "#174f42" };
}
