# GitHub Discussion 19020 — Accepted Answer

- Repository: tailwindlabs/tailwindcss
- Discussion number: 19020
- Question title: Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?
- Question URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020
- Question author: rozsazoltan
- Answer comment URL: https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-14528253
- Answer author: rozsazoltan
- Accepted answer: yes (`isAnswer: true`)
- Answer created (UTC): 2025-09-27T09:07:21Z
- Saved at (UTC): 2026-12-23T13:47:38Z

## Answer Markdown

Yes, a lot is missing from TailwindCSS v4's new CSS-first documentation. You can find the documented ones listed here (such as `--color-*`):
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces)

Many undocumented namespaces - like the `--text-color-*` or `--background-color-*` you mentioned - don't yet have a dedicated place, so the following table contains the complete list of what's missing.

Explanation of the table:
* The 1st column contains the old v3 JS-based key, which could be used in `theme.{key}` or `theme.extend.{key}`. Based on the v3 key, you can easily find its v4 counterpart.
* The 2nd column contains the corresponding new v4 CSS-first configuration namespace, which can be used within `@theme`. It may also include documented but renamed keys, in which case the key directly points to the corresponding entry.
* The 3rd column provides an explanation of which specific utility the key/namespace affects.

**Source**: [`philipp-spiess/theme-variable-namespaces-table.md`](https://gist.github.com/philipp-spiess/83101e0d0fce4d70fa080dbf31560894) - It's important to note that the source has been **expanded with records and columns**, providing a more complete picture of the changes between v3 and v4.

| Old&nbsp;Key&nbsp;([v3](https://v3.tailwindcss.com/docs/theme#configuration-reference))&nbsp;&nbsp;&nbsp; | New&nbsp;Namespace&nbsp;([v4](https://gist.github.com/philipp-spiess/83101e0d0fce4d70fa080dbf31560894))&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | Utility&nbsp;classes | Documented&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |
|:---|:---|:---|:---|
| `accentColor` | `--accent-color-*` | Accent color utilities<br>like `accent-blue-600` | [`--color-*`](https://tailwindcss.com/docs/accent-color#customizing-your-theme) |
| `animation` | [`--animate-*`](https://tailwindcss.com/docs/animation#customizing-your-theme) | Animation utilities<br>like `animate-spin` | ✅ |
| `aspectRatio` | [`--aspect-*`](https://tailwindcss.com/docs/aspect-ratio#customizing-your-theme) | Aspect ratio utilities<br>like `aspect-video` | ✅ |
| `backdropBlur` | `--backdrop-blur-*` | Backdrop blur utilities<br>like `backdrop-blur-md` | [`--blur-*`](https://tailwindcss.com/docs/backdrop-filter-blur#customizing-your-theme) |
| `backdropBrightness` | `--backdrop-brightness-*` | Backdrop brightness utilities<br>like `backdrop-brightness-125` | [⇲](https://tailwindcss.com/docs/backdrop-filter-brightness#using-a-custom-value) |
| `backdropContrast` | `--backdrop-contrast-*` | Backdrop contrast utilities<br>like `backdrop-contrast-125` | [⇲](https://tailwindcss.com/docs/backdrop-filter-contrast#using-a-custom-value) |
| `backdropGrayscale` | `--backdrop-grayscale-*` | Backdrop grayscale utilities<br>like `backdrop-grayscale` | [⇲](https://tailwindcss.com/docs/backdrop-filter-grayscale#using-a-custom-value) |
| `backdropHueRotate` | `--backdrop-hue-rotate-*` | Backdrop hue rotate utilities<br>like `backdrop-hue-rotate-60` | [⇲](https://tailwindcss.com/docs/backdrop-filter-hue-rotate#using-a-custom-value) |
| `backdropInvert` | `--backdrop-invert-*` | Backdrop invert utilities<br>like `backdrop-invert` | [⇲](https://tailwindcss.com/docs/backdrop-filter-invert#using-a-custom-value) |
| `backdropOpacity` | `--backdrop-opacity-*` | Backdrop opacity utilities<br>like `backdrop-opacity-50` | [⇲](https://tailwindcss.com/docs/backdrop-filter-opacity#using-a-custom-value) |
| `backdropSaturate` | `--backdrop-saturate-*` | Backdrop saturate utilities<br>like `backdrop-saturate-150` | [⇲](https://tailwindcss.com/docs/backdrop-filter-saturate#using-a-custom-value) |
| `backdropSepia` | `--backdrop-sepia-*` | Backdrop sepia utilities<br>like `backdrop-sepia` | [⇲](https://tailwindcss.com/docs/backdrop-filter-sepia#using-a-custom-value) |
| `backgroundColor` | `--background-color-*` | Background color utilities<br>like `bg-zinc-800` | [`--color-*`](https://tailwindcss.com/docs/background-color#customizing-your-theme) |
| `backgroundOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Any opacity can be applied <br>as a modifier like `bg-zinc-800/30` | [⇲](https://tailwindcss.com/docs/background-color#changing-the-opacity) |
| `backgroundImage` | `--background-image-*` | Background image/gradient utilities<br>like `bg-[url('/img.png')]`<br>and `bg-gradient-to-r` | [⇲](https://tailwindcss.com/docs/background-image#using-a-custom-value) |
| `backgroundPosition` | Not available | Can use [`bg-position-[value]` utility](https://tailwindcss.com/docs/background-position#using-a-custom-value) | [⇲](https://tailwindcss.com/docs/background-position#using-a-custom-value) |
| `backgroundSize` | Not available | Can use [`bg-size-[value]` utility](https://tailwindcss.com/docs/background-size#using-a-custom-value) |
| `blur` | `--blur-*` | Blur filter utilities<br>like `blur-md` | [⇲](https://tailwindcss.com/docs/background-size#using-a-custom-value) |
| `borderColor` | `--border-color-*` | Border color utilities<br>like `border-slate-300` | [`--color-*`](https://tailwindcss.com/docs/border-color#customizing-your-theme) |
| `borderOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Any opacity can be applied<br>as a modifier like `border-slate-300/30` | [⇲](https://tailwindcss.com/docs/border-color#changing-the-opacity) |
| `borderRadius` | [`--radius-*`](https://tailwindcss.com/docs/border-radius#customizing-your-theme) | Border radius utilities<br>like `rounded-sm` | ✅ |
| `borderSpacing` | `--border-spacing-*` | Table border-spacing utilities<br>like `border-spacing-4`<br>and `border-spacing-x-8` | [`--spacing-*`](https://tailwindcss.com/docs/border-spacing#customizing-your-theme) |
| `borderWidth` | `--border-width-*` | Border width utilities like<br>`border`, `border-2`, `border-x` | [⇲](https://tailwindcss.com/docs/border-width#using-a-custom-value) |
| `boxShadow` | [`--shadow-*`](https://tailwindcss.com/docs/box-shadow#customizing-shadows) | Box shadow utilities like<br>`shadow-md` and `shadow-lg` | ✅ |
| `boxShadowColor` | `--box-shadow-color-*` | Shadow color utilities<br>like `shadow-red-500` | [`--color-*`](https://tailwindcss.com/docs/box-shadow#customizing-shadow-colors) |
| [`screens`](https://v3.tailwindcss.com/docs/screens#configuring-custom-screens) | [`--breakpoint-*`](https://tailwindcss.com/docs/responsive-design#using-custom-breakpoints) | Responsive breakpoint variants<br>like `sm:*` | ✅ |
| `brightness` | `--brightness-*` | Brightness filter utilities<br>like `brightness-110` | [⇲](https://tailwindcss.com/docs/filter-brightness#using-a-custom-value) |
| `caretColor` | `--caret-color-*` | Caret color utilities<br>like `caret-rose-500` | [`--color-*`](https://tailwindcss.com/docs/caret-color#customizing-your-theme) |
| `colors` | [`--color-*`](https://tailwindcss.com/docs/colors#customizing-your-colors) | Color utilities like<br>`bg-red-500`, `text-sky-300`,<br>and many more | ✅ |
| `columns` | `--columns-*` | CSS multi‑column utilities like<br>`columns-3` and `columns-auto` | [⇲](https://tailwindcss.com/docs/columns#using-a-custom-value) |
| `container` | Not available | Can be declared as<br>[`@utility container { ... }`](https://tailwindcss.com/docs/upgrade-guide#container-configuration) | ✅ |
| Not available | [`--container-*`]((https://tailwindcss.com/docs/responsive-design#using-custom-container-sizes)) (_new_) | Container query variants like `@sm:*`<br>and size utilities like `max-w-md` | ✅ |
| `content` | Not available | Can use [`content-[value]` utility](https://tailwindcss.com/docs/content#basic-example) | ✅ |
| `contrast` | `--contrast-*` | Contrast filter utilities<br>like `contrast-125` | [⇲]() |
| `cursor` | `--cursor-*` | Cursor utilities like<br>`cursor-pointer` and `cursor-not-allowed` | [⇲]() |
| [`data`](https://v3.tailwindcss.com/docs/hover-focus-and-other-states#data-attributes) | Deprecated | Can declare custom-named selectors<br>by [`@custom-variant`](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute) | ✅ |
| [`supports`](https://v3.tailwindcss.com/docs/hover-focus-and-other-states#supports-rules) | Deprecated | Can declare custom-named selectors<br>by [`@custom-variant`](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute) | ✅ |
| `divideColor` | `--divide-color-*` | Divider color utilities<br>like `divide-gray-200` | [`--color-*`](https://tailwindcss.com/docs/border-color#customizing-your-theme)<br>[`--border-color-*`](https://github.com/tailwindlabs/tailwindcss/pull/18704) |
| `divideOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Any opacity can be applied<br>as a modifier like `divide-gray-200/30` | [⇲](https://tailwindcss.com/docs/filter-contrast#using-a-custom-value) |
| `divideWidth` | `--divide-width-*` | Divider width utilities like<br>`divide-x-2` and `divide-y` | [⇲](https://tailwindcss.com/docs/border-width#between-children) |
| `dropShadow` | `--drop-shadow-*` | Drop shadow filter utilities<br>like `drop-shadow-md` | ✅ |
| Not available | `--drop-shadow-color-*` | Drop shadow color utilities<br>like `drop-shadow-red-500` | [`--color-*`](https://tailwindcss.com/docs/filter-drop-shadow#customizing-shadow-colors) |
| `transitionTimingFunction` | `--ease-*` | Transition timing function utilities<br>like `ease-out` | ✅ |
| `fill` | `--fill-*` | SVG fill color utilities<br>like `fill-blue-500` | [`--color-*`](https://tailwindcss.com/docs/fill#customizing-your-theme) |
| `flexBasis` | `--flex-basis-*` | Flex basis utilities like<br>`basis-1/2` and `basis-40` | [`--container-*`](https://tailwindcss.com/docs/flex-basis#customizing-your-theme)<br>[`--spacing-*`](https://tailwindcss.com/docs/flex-basis#customizing-your-theme)
| `flexGrow` | Not available ([Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities)) | Can use [`grow-[value]` utility](https://tailwindcss.com/docs/flex-grow#using-a-custom-value) |
| `flexShrink` | Not available ([Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities)) | Can use [`shrink-[value]` utility](https://tailwindcss.com/docs/flex-shrink#using-a-custom-value) |
| `fontFamily` | [`--font-*`](https://tailwindcss.com/docs/font-family#customizing-your-theme) | Font family utilities<br>like `font-sans` | ✅ |
| Not available | [`--font-feature-settings-*`](https://tailwindcss.com/docs/font-family#customizing-your-theme) | Advanced font feature utilities via<br>`text-[font-feature-settings:'ss01']` | ✅ |
| Not available | [`--font-variation-settings-*`](https://tailwindcss.com/docs/font-family#customizing-your-theme) | Variable font axis utilities via<br>`text-[font-variation-settings:'wght'_600]` | ✅ |
| `fontSize` | [`--text-*`](https://tailwindcss.com/docs/font-size#customizing-your-theme) | Font size utilities<br>like `text-3xl` | ✅ |
| `fontWeight` | [`--font-weight-*`](https://tailwindcss.com/docs/font-weight#customizing-your-theme) | Font weight utilities<br>like `font-bold` | ✅ |
| `gap` | `--gap-*` | Gap utilities like<br>`gap-4`, `gap-x-2`, and `gap-y-8` | [⇲](https://tailwindcss.com/docs/gap#using-a-custom-value) |
| `gradientColorStops` | Not available | Can use global [`--color-*` namespace](https://tailwindcss.com/docs/colors#customizing-your-colors) | [`--color-*`](https://tailwindcss.com/docs/background-image#customizing-your-theme) |
| `gradientColorStopPositions` | `--gradient-color-stop-positions-*` | Gradient stop position utilities like<br>`from-10%`, `via-[35%]`, and `to-90%` | [⇲](https://tailwindcss.com/docs/background-image#using-a-custom-value) |
| `grayscale` | `--grayscale-*` | Grayscale filter utilities like<br>`grayscale` and `grayscale-0` | [⇲](https://tailwindcss.com/docs/filter-grayscale#using-a-custom-value) |
| `gridAutoColumns` | `--grid-auto-columns-*` | Auto columns utilities like<br>`auto-cols-fr` and `auto-cols-min` | [⇲](https://tailwindcss.com/docs/grid-auto-columns#using-a-custom-value) |
| `gridAutoRows` | `--grid-auto-rows-*` | Auto rows utilities like<br>`auto-rows-min` and `auto-rows-fr` | [⇲](https://tailwindcss.com/docs/grid-auto-rows#using-a-custom-value) |
| `gridColumn` | `--grid-column-*` | Grid column shorthand utilities<br>like `col-auto` or `col-[2/4]` | [⇲](https://tailwindcss.com/docs/grid-column#using-a-custom-value) |
| `gridColumnEnd` | `--grid-column-end-*` | Column end utilities<br>like `col-end-7` | [⇲](https://tailwindcss.com/docs/grid-column#starting-and-ending-lines) |
| `gridColumnStart` | `--grid-column-start-*` | Column start utilities<br>like `col-start-3` | [⇲](https://tailwindcss.com/docs/grid-column#starting-and-ending-lines) |
| `gridRow` | `--grid-row-*` | Grid row shorthand utilities<br>like `row-auto` or `row-[2/5]` | [⇲](https://tailwindcss.com/docs/grid-row#using-a-custom-value) |
| `gridRowEnd` | `--grid-row-end-*` | Row end utilities<br>like `row-end-4` | [⇲](https://tailwindcss.com/docs/grid-row#starting-and-ending-lines) |
| `gridRowStart` | `--grid-row-start-*` | Row start utilities<br>like `row-start-2` | [⇲](https://tailwindcss.com/docs/grid-row#starting-and-ending-lines) |
| `gridTemplateColumns` | `--grid-template-columns-*` | Grid template columns utilities<br>like `grid-cols-12` | [⇲](https://tailwindcss.com/docs/grid-template-columns#using-a-custom-value) |
| `gridTemplateRows` | `--grid-template-rows-*` | Grid template rows utilities<br>like `grid-rows-6` | [⇲](https://tailwindcss.com/docs/grid-template-rows#using-a-custom-value) |
| `height` | `--height-*` | Height utilities<br>like `h-64` and `h-screen` | [`--spacing-*`](https://tailwindcss.com/docs/height#customizing-your-theme) |
| `hueRotate` | `--hue-rotate-*` | Hue rotate filter utilities<br>like `hue-rotate-60` | [⇲](https://tailwindcss.com/docs/filter-hue-rotate#using-a-custom-value) |
| `inset` | `--inset-shadow-*` | Inset box shadow utilities<br>like `inset-shadow-xs` | ✅ |
| `invert` | `--invert-*` | Invert filter utilities like<br>`invert` and `invert-0` | [⇲](https://tailwindcss.com/docs/filter-invert#using-a-custom-value) |
| `keyframes` | Not available | Can use [`@keyframes` CSS at-rule](https://tailwindcss.com/docs/animation#customizing-your-theme) |
| `listStyleType` | `--list-style-type-*` | Marker style of a list utilities<br>like `list-decimal` | [⇲](https://tailwindcss.com/docs/list-style-type#using-a-custom-value) |
| `listStyleImage` | `--list-style-image-*` |  Marker images for list items utilities like<br>`list-image-[url(/img/checkmark.png)]` | [⇲](https://tailwindcss.com/docs/list-style-image#using-a-css-variable) |
| `letterSpacing` | [`--tracking-*`](https://tailwindcss.com/docs/letter-spacing#customizing-your-theme) | Letter spacing utilities<br>like `tracking-wide` | ✅ |
| `lineClamp` | `--line-clamp-*` | Line clamping utilities like<br>`line-clamp-3` and `line-clamp-none` | [⇲](https://tailwindcss.com/docs/line-clamp#using-a-custom-value) |
| `lineHeight` | `--leading-*` | Line height utilities<br>like `leading-tight` | [`--spacing-*`](https://tailwindcss.com/docs/line-height#customizing-your-theme) |
| `margin` | `--margin-*` | Margin utilities like<br>`mt-6`, `mx-auto`, and `-mb-2` | [`--spacing-*`](https://tailwindcss.com/docs/margin#customizing-your-theme) |
| `maxHeight` | `--max-height-*` | Max-height utilities like<br>`max-h-96` and `max-h-none` | [`--spacing-*`](https://tailwindcss.com/docs/max-height#customizing-your-theme) |
| `maxWidth` | `--max-width-*` | Max-width utilities like<br>`max-w-md` and `max-w-none` | [`--spacing-*`](https://tailwindcss.com/docs/max-width#customizing-your-theme) |
| `minHeight` | `--min-height-*` | Min-height utilities like<br>`min-h-0` and `min-h-screen` | [`--spacing-*`](https://tailwindcss.com/docs/min-height#customizing-your-theme) |
| `minWidth` | `--min-width-*` | Min-width utilities like<br>`min-w-0` and `min-w-full` | [`--spacing-*`](https://tailwindcss.com/docs/min-width#customizing-your-theme) |
| `objectPosition` | `--object-position-*` | Object position utilities like<br>`object-center` and `object-top-left` | [⇲](https://tailwindcss.com/docs/object-position#using-a-custom-value) |
| `opacity` | `--opacity-*` | Opacity utilities<br>like `opacity-60` | [⇲](https://tailwindcss.com/docs/opacity#using-a-custom-value) |
| `order` | `--order-*` | Flex/grid order utilities like<br>`order-3`, `order-first`, and `order-last` | [⇲](https://tailwindcss.com/docs/order#using-a-custom-value) |
| `outlineColor` | `--outline-color-*` | Outline color utilities<br>like `outline-sky-500` | [`--color-*`](https://tailwindcss.com/docs/outline-color#customizing-your-theme) |
| `outlineOffset` | `--outline-offset-*` | Outline offset utilities<br>like `outline-offset-4` | [⇲](https://tailwindcss.com/docs/outline-offset#using-a-custom-value) |
| `outlineWidth` | `--outline-width-*` | Outline width utilities<br>like `outline-2` | [⇲](https://tailwindcss.com/docs/outline-width#using-a-custom-value) |
| `padding` | `--padding-*` | Padding utilities like<br>`px-4`, `pt-2`, and `p-6` | [`--spacing-*`](https://tailwindcss.com/docs/padding#customizing-your-theme) |
| `placeholderColor` | Not available | Can use `placeholder:` variant<br>like [`placeholder:text-gray-500`](https://tailwindcss.com/docs/hover-focus-and-other-states#placeholder) |
| `placeholderOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Can use `placeholder:` variant<br>like [`placeholder:text-gray-500/30`](https://tailwindcss.com/docs/hover-focus-and-other-states#placeholder) |
| Not available | `--perspective-*` | Perspective utilities<br>like `perspective-near` | ✅ |
| Not available | `--perspective-origin-*` | Perspective origin utilities<br>like `perspective-origin-top-left` | [⇲](https://tailwindcss.com/docs/perspective-origin#using-a-custom-value) |
| `ringColor` | `--ring-color-*` | Ring color utilities<br>like `ring-indigo-500` | [`--color-*`](https://tailwindcss.com/docs/box-shadow#customizing-shadow-colors) |
| `ringOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Any opacity can be applied<br>as a modifier like `ring-indigo-500/30` | [⇲](https://tailwindcss.com/docs/box-shadow#setting-the-ring-color) |
| `ringOffsetColor` | `--ring-offset-color-*` | Ring offset color utilities<br>like `ring-offset-white` | [`--color-*`](https://tailwindcss.com/docs/box-shadow#customizing-shadow-colors) |
| `ringOffsetWidth` | `--ring-offset-width-*` | Ring offset width utilities<br>like `ring-offset-2` |
| `ringWidth` | `--ring-width-*` | Ring width utilities like<br>`ring` and `ring-2` | [⇲](https://tailwindcss.com/docs/box-shadow#adding-a-ring) |
| `rotate` | `--rotate-*` | Rotate utilities like<br>`rotate-45` and `-rotate-12` | [⇲](https://tailwindcss.com/docs/rotate#using-a-custom-value) |
| `saturate` | `--saturate-*` | Saturate filter utilities<br>like `saturate-150` | [⇲](https://tailwindcss.com/docs/filter-saturate#using-a-custom-value) |
| `scale` | `--scale-*` | Scale utilities like<br>`scale-95` and `scale-x-110` | [⇲](https://tailwindcss.com/docs/scale) |
| `scrollMargin` | `--scroll-margin-*` | Scroll margin utilities like<br>`scroll-mt-16` and `scroll-my-8` | [`--spacing-*`](https://tailwindcss.com/docs/scroll-margin#customizing-your-theme) |
| `scrollPadding` | `--scroll-padding-*` | Scroll padding utilities like<br>`scroll-px-4` and `scroll-py-8` | [`--spacing-*`](https://tailwindcss.com/docs/scroll-padding#customizing-your-theme) |
| `sepia` | `--sepia-*` | Sepia filter utilities like<br>`sepia` and `sepia-0` | [⇲](https://tailwindcss.com/docs/filter-sepia#using-a-custom-value) |
| `size` | `--size-*` | Square sizing utilities like<br>`size-12` (sets width & height) | [`--spacing-*`](https://tailwindcss.com/docs/width#customizing-your-theme) |
| `skew` | `--skew-*` | Skew utilities like<br>`skew-x-6` and `skew-y-3` | [⇲](https://tailwindcss.com/docs/skew#using-a-custom-value) |
| `space` | `--space-*` | Space-between utilities like<br>`space-x-2` and `space-y-4` | [⇲](https://tailwindcss.com/docs/margin#adding-space-between-children) |
| `spacing` | `--spacing-*` | Spacing and sizing utilities like<br>`px-4`, `max-h-16`, and many more | ✅ |
| `stroke` | `--stroke-*` | SVG stroke color utilities<br>like `stroke-red-500` | [`--color-*`](https://tailwindcss.com/docs/stroke#customizing-your-theme) |
| `strokeWidth` | `--stroke-width-*` | SVG stroke width utilities<br>like `stroke-2` | [⇲](https://tailwindcss.com/docs/stroke-width#using-a-custom-value) |
| Not available | `--tab-size-*` | Tab size utilities<br>like `tab-size-4` |
| `textColor` | `--text-color-*` | Text color utilities<br>like `text-emerald-500` | [`--color-*`](https://tailwindcss.com/docs/color#customizing-your-theme) |
| `textOpacity` | [Removed](https://tailwindcss.com/docs/upgrade-guide#removed-deprecated-utilities) | Any opacity can be applied<br>as a modifier like `text-emerald-500/30` | [⇲](https://tailwindcss.com/docs/color#changing-the-opacity) |
| `textDecorationColor` | `--text-decoration-color-*` | Decoration color utilities<br>like `decoration-pink-500` | [`--color-*`](https://tailwindcss.com/docs/text-decoration-color#customizing-your-theme) |
| `textDecorationThickness` | `--text-decoration-thickness-*` | Decoration thickness utilities like<br>`decoration-2` and `decoration-from-font` | [⇲](https://tailwindcss.com/docs/text-decoration-thickness#using-a-custom-value) |
| `textIndent` | `--text-indent-*` | Text indent utilities<br>like `indent-4` | [⇲](https://tailwindcss.com/docs/text-indent#using-a-custom-value) |
| Not available | [`--text-shadow-*`](https://tailwindcss.com/docs/text-shadow#customizing-your-theme) | Text shadow utilities<br>like `text-shadow-md` | ✅ |
| Not available | `--text-shadow-color-*` | Text shadow color utilities<br>like `text-shadow-red-500` | [`--color-*`](https://tailwindcss.com/docs/text-shadow#customizing-shadow-colors) |
| `textUnderlineOffset` | `--text-underline-offset-*` | Underline offset utilities<br>like `underline-offset-4` and `underline-offset-auto` | [⇲](https://tailwindcss.com/docs/text-underline-offset#using-a-custom-value) |
| `transformOrigin` | `--transform-origin-*` | Transform origin utilities<br>like `origin-top-left` | [⇲](https://tailwindcss.com/docs/transform-origin#using-a-custom-value) |
| `transitionDelay` | `--transition-delay-*` | Transition delay utilities<br>like `delay-150` | [⇲](https://tailwindcss.com/docs/transition-delay#using-a-custom-value) |
| `transitionDuration` | `--transition-duration-*` | Transition duration utilities<br>like `duration-300` | [⇲](https://tailwindcss.com/docs/transition-duration#using-a-custom-value) |
| `transitionProperty` | `--transition-property-*` | Transition property utilities like<br>`transition`, `transition-colors`, and `transition-[...]` | [⇲](https://tailwindcss.com/docs/transition-property#using-a-custom-value) |
| `translate` | `--translate-*` | Translate utilities like<br>`translate-x-1/2` and `-translate-y-4` | [⇲](https://tailwindcss.com/docs/translate#using-a-custom-value) |
| `width` | `--width-*` | Width utilities like<br>`w-1/2` and `w-64` | [`--spacing-*`](https://tailwindcss.com/docs/width#customizing-your-theme) |
| `zIndex` | `--z-index-*` | Z-index utilities like<br>`z-50` and `z-auto` | [⇲](https://tailwindcss.com/docs/z-index#using-a-custom-value) |

**Note**: _The list does not include the namespaces found in the [previous docs-reference](https://tailwindcss.com/docs/theme#theme-variable-namespaces), only those missing from it._

**The motivation behind Philipp Spiess's research:**

> I was looking into this today and prepared an exhaustive list but the full list ends up being **extremely long and not really useful so for now we're not going to make changes to the website** (_editor's note: v4 documentation_). I did, however, use my research and upload it to a GitHub Gist so here's the definitive version as of Tailwind CSS v4.1. ([source](https://github.com/tailwindlabs/tailwindcss.com/pull/2178#issuecomment-3281277063))

So you can use the namespaces within `@theme` directive, as demonstrated in the documentation.
* [How to use `@theme` directive](https://tailwindcss.com/docs/theme#overriding-the-default-theme)
