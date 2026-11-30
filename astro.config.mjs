// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://josmrpy.github.io",
  vite: {
    build: {
      cssMinify: false,
    },
  },
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
        pathname: "/josmrpy.png",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/u/**",
      },
    ],
  },
});
