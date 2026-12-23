# v3 theme keys to v4 namespaces

Use this lookup when migrating a v3 `theme` / `theme.extend` block to v4 `@theme`, or when a v4 variable does not generate the class you expect. The archived table is [TailwindLabs Discussion 19020](https://github.com/tailwindlabs/tailwindcss/discussions/19020) ([answer](https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-14528253)), based on [Philipp Spiess's namespace table](https://gist.github.com/philipp-spiess/83101e0d0fce4d70fa080dbf31560894) and reconciled here with the v4.1 compiler source and current [theme documentation](https://tailwindcss.com/docs/theme) on 2026-12-23. The raw snapshot is archived in this repository under `sources/discussions/tailwindlabs/tailwindcss/19020/`.

## How namespaces map

In v3, keys live under `theme` or `theme.extend`. In v4, a `@theme` namespace declares variables that feed matching utilities:

```css
@theme {
  --color-ocean: #075985; /* shared color utilities */
  --background-color-surface: #0b1220; /* scoped bg-surface color */
  --text-color-ink: #e2e8f0; /* scoped text-ink color */
  --spacing-gutter: 1.25rem; /* shared spacing scale */
  --radius-card: 0.75rem;
}
```

- `--color-*` feeds all color-aware utilities. Per-utility color namespaces such as `--background-color-*`, `--border-color-*`, `--text-color-*`, `--ring-color-*` and `--fill-*` still exist when you deliberately want one utility scope; prefer `--color-*` for shared colors.
- Most spacing-derived per-utility namespaces (`--margin-*`, `--padding-*`, `--gap-*`, `--width-*`, `--height-*`, `--inset-*`, and similar) exist in the compiler alongside the shared `--spacing-*` scale. Prefer `--spacing-*` unless only one utility should change; verify per-utility aliases in the installed compiler because many are not in the official docs.
- A custom namespace name outside the built-in set does not create utilities by itself; register the utility mapping with `@utility` and `--value()`. See [extending Tailwind](extensions.md).
- To defer migration, load the old JS file with `@config "../tailwind.config.js";`. Do not also move the same values into `@theme` or register the same plugin twice. See the [migration matrix](migration.md) and [theme guide](theme.md).

## Direct mappings (v3 key to v4 namespace)

| v3 JS key | v4 `@theme` namespace | What it generates |
| --- | --- | --- |
| `accentColor` | `--accent-color-*` | Accent color utilities like `accent-blue-600` |
| `animation` | `--animate-*` | Animation utilities like `animate-spin` |
| `aspectRatio` | `--aspect-*` | Aspect ratio utilities like `aspect-video` |
| `backdropBlur` | `--backdrop-blur-*` | Backdrop blur utilities like `backdrop-blur-md` |
| `backdropBrightness` | `--backdrop-brightness-*` | Backdrop brightness utilities like `backdrop-brightness-125` |
| `backdropContrast` | `--backdrop-contrast-*` | Backdrop contrast utilities like `backdrop-contrast-125` |
| `backdropGrayscale` | `--backdrop-grayscale-*` | Backdrop grayscale utilities like `backdrop-grayscale` |
| `backdropHueRotate` | `--backdrop-hue-rotate-*` | Backdrop hue rotate utilities like `backdrop-hue-rotate-60` |
| `backdropInvert` | `--backdrop-invert-*` | Backdrop invert utilities like `backdrop-invert` |
| `backdropOpacity` | `--backdrop-opacity-*` | Backdrop opacity utilities like `backdrop-opacity-50` |
| `backdropSaturate` | `--backdrop-saturate-*` | Backdrop saturate utilities like `backdrop-saturate-150` |
| `backdropSepia` | `--backdrop-sepia-*` | Backdrop sepia utilities like `backdrop-sepia` |
| `backgroundColor` | `--background-color-*` | Background color utilities like `bg-zinc-800` |
| `backgroundImage` | `--background-image-*` | Background image/gradient utilities like `bg-[url('/img.png')]` and `bg-gradient-to-r` |
| `blur` | `--blur-*` | Blur filter utilities like `blur-md` |
| `borderColor` | `--border-color-*` | Border color utilities like `border-slate-300` |
| `borderRadius` | `--radius-*` | Border radius utilities like `rounded-sm` |
| `borderSpacing` | `--border-spacing-*` | Table border-spacing utilities like `border-spacing-4` and `border-spacing-x-8` |
| `borderWidth` | `--border-width-*` | Border width utilities like `border`, `border-2`, `border-x` |
| `boxShadow` | `--shadow-*` | Box shadow utilities like `shadow-md` and `shadow-lg` |
| `boxShadowColor` | `--box-shadow-color-*` | Shadow color utilities like `shadow-red-500` |
| `brightness` | `--brightness-*` | Brightness filter utilities like `brightness-110` |
| `caretColor` | `--caret-color-*` | Caret color utilities like `caret-rose-500` |
| `colors` | `--color-*` | Color utilities like `bg-red-500`, `text-sky-300`, and many more |
| `columns` | `--columns-*` | CSS multi‑column utilities like `columns-3` and `columns-auto` |
| `contrast` | `--contrast-*` | Contrast filter utilities like `contrast-125` |
| `cursor` | `--cursor-*` | Cursor utilities like `cursor-pointer` and `cursor-not-allowed` |
| `divideColor` | `--divide-color-*` | Divider color utilities like `divide-gray-200` |
| `divideWidth` | `--divide-width-*` | Divider width utilities like `divide-x-2` and `divide-y` |
| `dropShadow` | `--drop-shadow-*` | Drop shadow filter utilities like `drop-shadow-md` |
| `fill` | `--fill-*` | SVG fill color utilities like `fill-blue-500` |
| `flexBasis` | `--flex-basis-*` | Flex basis utilities like `basis-1/2` and `basis-40` |
| `fontFamily` | `--font-*` | Font family utilities like `font-sans` |
| `fontSize` | `--text-*` | Font size utilities like `text-3xl` |
| `fontWeight` | `--font-weight-*` | Font weight utilities like `font-bold` |
| `gap` | `--gap-*` | Gap utilities like `gap-4`, `gap-x-2`, and `gap-y-8` |
| `gradientColorStopPositions` | `--gradient-color-stop-positions-*` | Gradient stop position utilities like `from-10%`, `via-[35%]`, and `to-90%` |
| `grayscale` | `--grayscale-*` | Grayscale filter utilities like `grayscale` and `grayscale-0` |
| `gridAutoColumns` | `--grid-auto-columns-*` | Auto columns utilities like `auto-cols-fr` and `auto-cols-min` |
| `gridAutoRows` | `--grid-auto-rows-*` | Auto rows utilities like `auto-rows-min` and `auto-rows-fr` |
| `gridColumn` | `--grid-column-*` | Grid column shorthand utilities like `col-auto` or `col-[2/4]` |
| `gridColumnEnd` | `--grid-column-end-*` | Column end utilities like `col-end-7` |
| `gridColumnStart` | `--grid-column-start-*` | Column start utilities like `col-start-3` |
| `gridRow` | `--grid-row-*` | Grid row shorthand utilities like `row-auto` or `row-[2/5]` |
| `gridRowEnd` | `--grid-row-end-*` | Row end utilities like `row-end-4` |
| `gridRowStart` | `--grid-row-start-*` | Row start utilities like `row-start-2` |
| `gridTemplateColumns` | `--grid-template-columns-*` | Grid template columns utilities like `grid-cols-12` |
| `gridTemplateRows` | `--grid-template-rows-*` | Grid template rows utilities like `grid-rows-6` |
| `height` | `--height-*` | Height utilities like `h-64` and `h-screen` |
| `hueRotate` | `--hue-rotate-*` | Hue rotate filter utilities like `hue-rotate-60` |
| `inset` | `--inset-*` | Inset utilities like `inset-4` and `top-2`; falls back to `--spacing-*` |
| `invert` | `--invert-*` | Invert filter utilities like `invert` and `invert-0` |
| `letterSpacing` | `--tracking-*` | Letter spacing utilities like `tracking-wide` |
| `lineClamp` | `--line-clamp-*` | Line clamping utilities like `line-clamp-3` and `line-clamp-none` |
| `lineHeight` | `--leading-*` | Line height utilities like `leading-tight` |
| `listStyleImage` | `--list-style-image-*` | Marker images for list items utilities like `list-image-[url(/img/checkmark.png)]` |
| `listStyleType` | `--list-style-type-*` | Marker style of a list utilities like `list-decimal` |
| `margin` | `--margin-*` | Margin utilities like `mt-6`, `mx-auto`, and `-mb-2` |
| `maxHeight` | `--max-height-*` | Max-height utilities like `max-h-96` and `max-h-none` |
| `maxWidth` | `--max-width-*` | Max-width utilities like `max-w-md` and `max-w-none` |
| `minHeight` | `--min-height-*` | Min-height utilities like `min-h-0` and `min-h-screen` |
| `minWidth` | `--min-width-*` | Min-width utilities like `min-w-0` and `min-w-full` |
| `objectPosition` | `--object-position-*` | Object position utilities like `object-center` and `object-top-left` |
| `opacity` | `--opacity-*` | Opacity utilities like `opacity-60` |
| `order` | `--order-*` | Flex/grid order utilities like `order-3`, `order-first`, and `order-last` |
| `outlineColor` | `--outline-color-*` | Outline color utilities like `outline-sky-500` |
| `outlineOffset` | `--outline-offset-*` | Outline offset utilities like `outline-offset-4` |
| `outlineWidth` | `--outline-width-*` | Outline width utilities like `outline-2` |
| `padding` | `--padding-*` | Padding utilities like `px-4`, `pt-2`, and `p-6` |
| `ringColor` | `--ring-color-*` | Ring color utilities like `ring-indigo-500` |
| `ringOffsetColor` | `--ring-offset-color-*` | Ring offset color utilities like `ring-offset-white` |
| `ringOffsetWidth` | `--ring-offset-width-*` | Ring offset width utilities like `ring-offset-2` |
| `ringWidth` | `--ring-width-*` | Ring width utilities like `ring` and `ring-2` |
| `rotate` | `--rotate-*` | Rotate utilities like `rotate-45` and `-rotate-12` |
| `saturate` | `--saturate-*` | Saturate filter utilities like `saturate-150` |
| `scale` | `--scale-*` | Scale utilities like `scale-95` and `scale-x-110` |
| `screens` | `--breakpoint-*` | Responsive breakpoint variants like `sm:*` |
| `scrollMargin` | `--scroll-margin-*` | Scroll margin utilities like `scroll-mt-16` and `scroll-my-8` |
| `scrollPadding` | `--scroll-padding-*` | Scroll padding utilities like `scroll-px-4` and `scroll-py-8` |
| `sepia` | `--sepia-*` | Sepia filter utilities like `sepia` and `sepia-0` |
| `size` | `--size-*` | Square sizing utilities like `size-12` (sets width & height) |
| `skew` | `--skew-*` | Skew utilities like `skew-x-6` and `skew-y-3` |
| `space` | `--space-*` | Space-between utilities like `space-x-2` and `space-y-4` |
| `spacing` | `--spacing-*` | Spacing and sizing utilities like `px-4`, `max-h-16`, and many more |
| `stroke` | `--stroke-*` | SVG stroke color utilities like `stroke-red-500` |
| `strokeWidth` | `--stroke-width-*` | SVG stroke width utilities like `stroke-2` |
| `textColor` | `--text-color-*` | Text color utilities like `text-emerald-500` |
| `textDecorationColor` | `--text-decoration-color-*` | Decoration color utilities like `decoration-pink-500` |
| `textDecorationThickness` | `--text-decoration-thickness-*` | Decoration thickness utilities like `decoration-2` and `decoration-from-font` |
| `textIndent` | `--text-indent-*` | Text indent utilities like `indent-4` |
| `textUnderlineOffset` | `--text-underline-offset-*` | Underline offset utilities like `underline-offset-4` and `underline-offset-auto` |
| `transformOrigin` | `--transform-origin-*` | Transform origin utilities like `origin-top-left` |
| `transitionDelay` | `--transition-delay-*` | Transition delay utilities like `delay-150` |
| `transitionDuration` | `--transition-duration-*` | Transition duration utilities like `duration-300` |
| `transitionProperty` | `--transition-property-*` | Transition property utilities like `transition`, `transition-colors`, and `transition-[...]` |
| `transitionTimingFunction` | `--ease-*` | Transition timing function utilities like `ease-out` |
| `translate` | `--translate-*` | Translate utilities like `translate-x-1/2` and `-translate-y-4` |
| `width` | `--width-*` | Width utilities like `w-1/2` and `w-64` |
| `zIndex` | `--z-index-*` | Z-index utilities like `z-50` and `z-auto` |

## Removed, replaced or deprecated keys

| v3 JS key | v4 status | Replacement |
| --- | --- | --- |
| `backgroundOpacity` | Removed | Any opacity can be applied as a modifier like `bg-zinc-800/30` |
| `backgroundPosition` | Not available | Can use [`bg-position-[value]` utility](https://tailwindcss.com/docs/background-position#using-a-custom-value) |
| `backgroundSize` | Not available | Can use [`bg-size-[value]` utility](https://tailwindcss.com/docs/background-size#using-a-custom-value) |
| `borderOpacity` | Removed | Any opacity can be applied as a modifier like `border-slate-300/30` |
| `container` | Not available | Define your own `@utility container { ... }` if you need the v3 container behavior |
| `content` | Not available | Can use [`content-[value]` utility](https://tailwindcss.com/docs/content#basic-example) |
| `data` | Deprecated | Can declare custom-named selectors by `@custom-variant` |
| `divideOpacity` | Removed | Any opacity can be applied as a modifier like `divide-gray-200/30` |
| `flexGrow` | Not available (Removed) | Can use [`grow-[value]` utility](https://tailwindcss.com/docs/flex-grow#using-a-custom-value) |
| `flexShrink` | Not available (Removed) | Can use [`shrink-[value]` utility](https://tailwindcss.com/docs/flex-shrink#using-a-custom-value) |
| `gradientColorStops` | Not available | Can use global `--color-*` namespace |
| `keyframes` | Not available | Define `@keyframes` for `--animate-*` in `@theme` or in ordinary CSS |
| `placeholderColor` | Not available | Use the `placeholder:` variant, e.g. `placeholder:text-gray-500` |
| `placeholderOpacity` | Removed | Use a slash modifier, e.g. `placeholder:text-gray-500/30` |
| `ringOpacity` | Removed | Any opacity can be applied as a modifier like `ring-indigo-500/30` |
| `supports` | Deprecated | Can declare custom-named selectors by `@custom-variant` |
| `textOpacity` | Removed | Any opacity can be applied as a modifier like `text-emerald-500/30` |

## Namespaces without a v3 key

These namespaces are v4 additions (some require a recent minor release). Check the installed compiler before using them.

| v4 `@theme` namespace | What it generates |
| --- | --- |
| `--container-*` | Container query variants like `@sm:*` and size utilities like `max-w-md` |
| `--drop-shadow-color-*` | Drop shadow color utilities like `drop-shadow-red-500` |
| `--font-feature-settings-*` | Advanced font feature utilities via `text-[font-feature-settings:'ss01']` |
| `--font-variation-settings-*` | Variable font axis utilities via `text-[font-variation-settings:'wght'_600]` |
| `--inset-shadow-*` | Inset box-shadow utilities like `inset-shadow-xs` (v4 addition) |
| `--perspective-*` | Perspective utilities like `perspective-near` |
| `--perspective-origin-*` | Perspective origin utilities like `perspective-origin-top-left` |
| `--tab-size-*` | Tab size utilities like `tab-size-4` |
| `--text-shadow-*` | Text shadow utilities like `text-shadow-md` |
| `--text-shadow-color-*` | Text shadow color utilities like `text-shadow-red-500` |
| `--zoom-*` | Zoom utilities like `zoom-compact` (v4.3; verify the installed compiler) |

## Check the result

Compile one utility per migrated namespace with the project's own Tailwind version and inspect the emitted declaration. A variable can exist in CSS and still emit no utility when its namespace is wrong, its value type is invalid, or the utility is not loaded in that entry. Later minor releases add namespaces (for example `--zoom-*`); an older compiler may not recognize them.

## Notes on the archive

The archived answer is historical evidence, not a guarantee. Its `inset` row incorrectly pointed to `--inset-shadow-*`; the v4.1 compiler maps inset utilities through `--inset-*` (falling back to `--spacing-*`), while `--inset-shadow-*` controls inset box-shadow utilities. The discussion's comments also noted a `--rounded-*` typo in an earlier revision; `--radius-*` is the namespace. Current docs may document additional namespaces; follow the installed version when they disagree.

Evidence: [Discussion 19020](https://github.com/tailwindlabs/tailwindcss/discussions/19020), [accepted answer](https://github.com/tailwindlabs/tailwindcss/discussions/19020#discussioncomment-14528253), [namespace source list](https://gist.github.com/philipp-spiess/83101e0d0fce4d70fa080dbf31560894), [theme docs](https://tailwindcss.com/docs/theme), [v3 theme configuration reference](https://v3.tailwindcss.com/docs/theme#configuration-reference).
