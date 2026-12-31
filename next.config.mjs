import createMDX from "@next/mdx";
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
} from "next/constants.js";

export default async function config(phase) {
  if ([PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD].includes(phase)) {
    const { build } = await import("esbuild");
    await build({
      entryPoints: ["src/features/components/runtime.ts"],
      outfile: "public/component-runtime.js",
      bundle: true,
      minify: true,
      define: { "process.env.NODE_ENV": '"production"' },
    });
  }
  return createMDX()({
    pageExtensions: ["ts", "tsx", "mdx"],
    async redirects() {
      return [{ source: "/", destination: "/en", permanent: false }];
    },
    poweredByHeader: false,
  });
}
