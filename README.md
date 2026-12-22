# Run the Eleventy Image transform on only one folder

By default, `eleventyImageTransformPlugin` processes every `<img>` in your output. This snippet limits it to the images in one folder and leaves every other `<img>` exactly as you wrote it.

## How it works

The Eleventy Image plugin works through Eleventy's HTML transform. That transform is open to anyone, so we can add one small step of our own to it. The step looks at every `<img>` and adds an `eleventy:ignore` attribute to the ones outside your folder. The image plugin skips those and removes the attribute from the output.

## Use it

1. Install `@11ty/eleventy-img` if you haven't already.
2. Copy `eleventy.config.js` into your project, or add its parts to the config you have.
3. In `PROCESS_ONLY`, change `images/optimize/` to the folder you want processed.
4. Use your own images. Set their sizes the way you normally would with the image plugin, for example a `width` attribute on the `<img>`, or the plugin's `widths` option.

The comments in `eleventy.config.js` explain how the folder matching works and where it can surprise you.

It was checked with Eleventy 3.1.8 and 4.0.0-alpha.13, and `@11ty/eleventy-img` 7.1.1.

## About this

This was put together in answer to a reader's question on the Eleventy Discord server. It's a working snippet, not a package or a supported project. Try it on your own site before you rely on it.
