import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

/**
 * Only images whose `src` contains this folder are processed.
 * Change it to your own folder.
 *
 * The pattern looks for `images/optimize/` at the start of the `src` or after
 * any `/`, so these all match:
 *   /images/optimize/a.jpg
 *   images/optimize/a.jpg
 *   ./images/optimize/a.jpg
 *   ../images/optimize/a.jpg
 *
 * It matches the text of `src`, not the file it points to. A path such as
 * /other/images/optimize/a.jpg or a remote URL containing the folder name
 * matches too. Make the pattern stricter if you need that.
 *
 * Not checked: an input directory other than the project root, and Windows paths.
 */
const PROCESS_ONLY = /(^|\/)images\/optimize\//;

/**
 * Eleventy Image's transform plugin runs through Eleventy's HTML transform.
 * That is the hook used here: `addPosthtmlPlugin` adds a step that runs on
 * every `<img>`. Any image outside the folder above gets an `eleventy:ignore`
 * attribute, which the transform skips and removes from the output.
 *
 * The order of the two calls does not matter. The image plugin registers its
 * step at priority -1, and a step added with no options gets priority 0, so
 * this one always runs first.
 *
 * Needs Eleventy 3.1.0 or later.
 *
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);

  // Your site's path prefix, if it has one (for example "/blog"). Empty if not.
  // "blog", "/blog" and "/blog/" all give "/blog".
  const prefix = () => {
    const trimmed = (eleventyConfig.pathPrefix || "").replace(/^\/+|\/+$/g, "");
    return trimmed ? `/${trimmed}` : "";
  };

  // Step 1. Runs before the image plugin.
  // - If the path prefix was already added to an image link (for example by the
  //   `url` filter), take it off, so the image plugin can find the real file.
  // - Mark every image outside your folder, so the image plugin skips it.
  // A real folder with the same name as your prefix will be mistaken for the prefix.
  eleventyConfig.htmlTransformer.addPosthtmlPlugin("html", () => (tree) => {
    tree.match({ tag: "img" }, (node) => {
      let src = node.attrs?.src ?? "";
      const p = prefix();
      if (p && (src === p || src.startsWith(`${p}/`))) {
        src = src.slice(p.length) || "/";
        node.attrs = { ...node.attrs, src };
      }
      if (!PROCESS_ONLY.test(src)) {
        node.attrs = { ...node.attrs, "eleventy:ignore": "" };
      }
      return node;
    });
  });

  // Step 2. Runs after everything else, the image plugin included.
  // Puts the path prefix back on image links, once. Links to pages are left
  // alone, and nothing happens if your site has no path prefix.
  eleventyConfig.htmlTransformer.addUrlTransform(
    "html",
    (url, context) => {
      // Eleventy 3.0.0 does not pass the tag, so stop with a clear message.
      if (!context) {
        throw new Error(
          "This config needs Eleventy 3.1.0 or later. Eleventy 3.0.0 does not tell URL callbacks which tag a URL is in, and this config needs that.",
        );
      }
      const { tag } = context;
      const p = prefix();
      if (!p || (tag !== "img" && tag !== "source")) return url;
      if (!url.startsWith("/") || url.startsWith("//")) return url;
      if (url === p || url.startsWith(`${p}/`)) return url;
      return p + url;
    },
    { priority: -3 },
  );

  // Skip this line if your site already copies its images some other way.
  eleventyConfig.addPassthroughCopy("images");
}
