import createMDX from "@next/mdx";

export default createMDX()({
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  poweredByHeader: false,
});
