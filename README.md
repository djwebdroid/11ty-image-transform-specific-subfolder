# Run the Eleventy Image transform on only one folder

*Posted 22 December 2026. Last updated 22 December 2026. See [Updates](#updates) for what changed.*

By default, `eleventyImageTransformPlugin` processes every `<img>` in your output. This snippet limits it to the images in one folder and leaves every other `<img>` exactly as you wrote it.

## How it works

The Eleventy Image plugin works through Eleventy's HTML transform. That transform is open to anyone, so we can add a small step of our own to it. The step looks at every `<img>` and adds an `eleventy:ignore` attribute to the ones outside your folder. The image plugin skips those and removes the attribute from the output. A second step, which only matters if your site has a path prefix, runs last and puts the prefix back on image links.

## Use it

1. You need Eleventy 3.1.0 or higher. Install `@11ty/eleventy-img` if you haven't already.
2. This snippet sets up the Eleventy Image plugin along with its own step in Eleventy's HTML transform. If your project already has an `eleventy.config.js`, or already uses the image plugin or its own HTML transforms, don't paste this over them. Add the parts of this one to yours, and adjust your own transforms to fit. Keep a copy of your current config first, so you can go back if you don't like the result.
3. In `PROCESS_ONLY`, change `images/optimize/` to the folder you want processed.
4. Use your own images. Set their sizes the way you normally would with the image plugin, for example a `width` attribute on the `<img>`, or the plugin's `widths` option.

The comments in `eleventy.config.js` explain how the folder matching works and where it can surprise you.

## Where it works

It works on Eleventy 3.1.0 and higher, including sites that use a path prefix, with or without the `url` filter on image paths. We tried it with the versions from the time Eleventy 3.1.0 came out (Eleventy 3.1.0 with `@11ty/eleventy-img` 6.0.4) and with current ones (Eleventy 3.1.8 with `@11ty/eleventy-img` 7.1.1). We haven't tried every version in between. If you're still on Eleventy 3.0 or earlier, this probably isn't a solution you can use.

### Gotcha: a real folder named like your sub-folder

If your site is served from a sub-folder and your images sit in a real folder with the same name, this code won't find them. For example, your site is served from `/blog/`:

```js
// eleventy.config.js
return { pathPrefix: "/blog/" };
```

and your images are in a real folder called `blog`, so this file exists at `blog/images/optimize/c.jpg`:

```html
<img src="/blog/images/optimize/c.jpg" alt="">
```

The code takes `/blog` off the image path, because it can't tell it from the prefix, then looks for `images/optimize/c.jpg`. That file isn't there, so the build stops with a "no such file" error. To avoid it, keep your images in a folder with a different name.

## Updates

- **22 Dec 2026:** The first version failed on sites with a path prefix, with an error when the image path went through the `url` filter. After several attempts, this version fixes that, using the same Eleventy HTML transform with one extra step. It needs Eleventy 3.1.0 or higher.
- **22 Dec 2026:** First post.

## About this

This was put together in answer to a reader's question on the Eleventy Discord server, and we played around with it until it worked. It's a working snippet, not a package or a supported project. Try it on your own site before you rely on it.
