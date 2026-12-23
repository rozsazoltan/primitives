# Stack Overflow Question 79938380 — Answers

- Question ID: 79938380
- Question title: Making base color utility class in Tailwind
- Question URL: https://stackoverflow.com/questions/79938380/making-base-color-utility-class-in-tailwind
- Question author: Jurakin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79938383
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79938380/making-base-color-utility-class-in-tailwind/79938383#79938383
- Question author: Jurakin

### Answer Markdown

### CSS-first configuration only

There's currently no native way to do this. Your request is reasonable, and it has been raised with the Tailwind CSS team before, but it does not seem to be a priority at the moment.

* https://github.com/tailwindlabs/tailwindcss/discussions/18702

### JavaScript-based plugin

You can solve it with a JavaScript plugin.

I would personally define base consistently as a single color:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const shades = [
      '50',
      '100',
      '200',
      '300',
      '400',
      '500',
      '600',
      '700',
      '800',
      '900',
      '950',
    ]

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            base: tailwind.colors.sky,
          },
        },
      },
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="size-32 bg-base-500"></div>

<!-- end snippet -->

However, your approach can also be implemented if you need a utility that handles such a dynamic `--base-*` variable:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const shades = [
      '50',
      '100',
      '200',
      '300',
      '400',
      '500',
      '600',
      '700',
      '800',
      '900',
      '950',
    ]

    function isColorScale(value) {
      return (
        value &&
        typeof value === 'object' &&
        shades.every((shade) => Object.prototype.hasOwnProperty.call(value, shade))
      )
    }

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            base: Object.fromEntries(
              shades.map((shade) => [shade, `var(--base-${shade})`])
            ),
          },
        },
      },
      plugins: [
        tailwind.plugin(function ({ matchUtilities, theme }) {
          const colors = theme('colors')

          const colorNames = Object.fromEntries(
            Object.entries(colors)
              .filter(([name, value]) => name !== 'base' && isColorScale(value))
              .map(([name]) => [name, name])
          )

          matchUtilities(
            {
              base: function (value) {
                const colorScale = theme(`colors.${value}`)

                if (!isColorScale(colorScale)) {
                  return {}
                }

                return Object.fromEntries(
                  shades.map((shade) => [`--base-${shade}`, colorScale[shade]])
                )
              },
            },
            {
              values: colorNames,
            }
          )
        }),
      ],
    }


<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="m-4 flex gap-4">
      <div class="base-amber">
        <div class="size-32 bg-base-500"></div>
      </div>
      <div class="base-emerald">
        <div class="size-32 bg-base-500">
          <div class="base-purple size-16 bg-base-500"></div>
        </div>
      </div>
    </div>



<!-- end snippet -->

Of course, these examples are written for v3, where you can implement ad hoc JavaScript plugins directly via the CDN.

In v4, you need to create a JavaScript file and add it using the `@plugin` directive:

**myplugin.mjs**
```js
import plugin from 'tailwindcss/plugin'
import colors from 'tailwindcss/colors'

const shades = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '500',
  '600',
  '700',
  '800',
  '900',
  '950',
]

function isColorScale(value) {
  return (
    value &&
    typeof value === 'object' &&
    shades.every((shade) => Object.prototype.hasOwnProperty.call(value, shade))
  )
}

function normalizeColorName(value) {
  const colorName = String(value ?? '').trim()

  if (!/^[a-zA-Z0-9_-]+$/.test(colorName)) {
    return null
  }

  return colorName
}

function createBaseVariables(value) {
  const colorName = normalizeColorName(value)

  if (!colorName) {
    return {}
  }

  return Object.fromEntries(
    shades.map((shade) => [
      `--base-${shade}`,
      `var(--color-${colorName}-${shade})`,
    ]),
  )
}

const colorNames = Object.fromEntries(
  Object.entries(colors)
    .filter(([, value]) => isColorScale(value))
    .map(([name]) => [name, name]),
)

export default plugin(
  function ({ matchUtilities }) {
    matchUtilities(
      {
        base: createBaseVariables,
      },
      {
        values: colorNames,
        type: ['any'],
      },
    )
  },
  {
    theme: {
      extend: {
        colors: {
          base: Object.fromEntries(
            shades.map((shade) => [shade, `var(--base-${shade})`]),
          ),
        },
      },
    },
  },
)
```

**app.css**
```css
@import "tailwindcss";

@plugin "./myplugin.mjs";
```
