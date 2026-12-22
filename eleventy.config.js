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
 * Not checked: `pathPrefix` or the `url` filter (they can change the `src`
 * the plugin sees), and an input directory other than the project root.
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
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);

  eleventyConfig.htmlTransformer.addPosthtmlPlugin("html", () => (tree) => {
    tree.match({ tag: "img" }, (node) => {
      const src = node.attrs?.src ?? "";
      if (!PROCESS_ONLY.test(src)) {
        node.attrs = { ...node.attrs, "eleventy:ignore": "" };
      }
      return node;
    });
  });

  // Skip this line if your site already copies its images some other way.
  eleventyConfig.addPassthroughCopy("images");
}
