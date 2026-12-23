# IntelliSense, linting and formatting

First compare editor behavior with the real build. A working suggestion does not load CSS in the browser. A missing suggestion does not prove a utility is invalid. If the build itself rejects `@apply`, use [the compiler checklist](apply.md).

## No Tailwind completions

1. Open the correct workspace folder. Check the official Tailwind CSS IntelliSense extension is enabled **in that environment**, including WSL, dev containers or remote workspaces. Confirm the local Tailwind dependency resolves there.
2. Read the Tailwind CSS output channel. Look for an initialized project, resolved compiler version and detected entry. For v4 that is a CSS file importing Tailwind; v3 normally uses a Tailwind config. Do not add a dummy v3 config to trigger v4 detection.
3. Try a literal `class="bg-sky-` in an HTML file associated with that project. If this succeeds but JSX or another language fails, inspect the editor language ID, string suggestions and class context. If it fails everywhere, fix project detection first.
4. For ambiguous workspaces, explicitly map each entry to its templates. Prefer automatic detection when it already works. Check installed extension settings before using experimental keys.

```json
{
  "files.associations": { "*.css": "tailwindcss" },
  "editor.quickSuggestions": { "strings": "on" },
  "tailwindCSS.experimental.configFile": {
    "apps/shop/src/app.css": "apps/shop/**",
    "apps/admin/src/app.css": "apps/admin/**"
  },
  "tailwindCSS.classAttributes": ["class", "className", "ngClass"],
  "tailwindCSS.classFunctions": ["cn", "clsx", "cva", "tw", "tw.style"],
  "tailwindCSS.includeLanguages": { "templ": "html" },
  "tailwindCSS.colorDecorators": true
}
```

Apply only relevant settings at workspace scope. If ordinary CSS files require other language services, narrow the file pattern. Keep existing associations. In v3 use the config file path instead of a v4 CSS entry. For another template language, map its actual language ID with `tailwindCSS.includeLanguages` only when its syntax fits. `tailwindCSS.classAttributes` adds prop names that receive class strings; `tailwindCSS.classFunctions` tells the extension which wrapper functions to inspect, so completions and color previews work in `tw("bg-sky-600")`. For `twrnc`, current IntelliSense recognizes `tw` and `tw.style` through `classFunctions`; older versions may need `"style"` in `classAttributes` or a regex. Class-function completion does not make interpolated names detectable at build time.

### Completions inside helper calls

For a helper/object whose classes are not literal arguments, `tailwindCSS.experimental.classRegex` can capture strings from arbitrary code. It scans many matches and is easy to make too broad, so prefer `classFunctions` when possible. Use a narrow regex and check the affected files; see [IntelliSense configuration](https://stackoverflow.com/a/79561483), [NativeWind/twrnc](https://stackoverflow.com/a/79522227).

```json
{
  "tailwindCSS.experimental.classRegex": [
    ["styles\\s*=\\s*\\{([^}]*)\\}", "(?:'|\"|`)([^'\"`]*)(?:'|\"|`)"]
  ]
}
```

## Warnings and sorting

| Message or symptom | Check |
| --- | --- |
| Unknown at-rule on `@theme`, `@utility`, `@apply` | Identify the diagnostic source. Use Tailwind CSS language mode for the editor. For Stylelint teach only the affected rules about supported directives. Do not disable all CSS validation. |
| Selector or HTML class pattern rejects `:`, `/`, `!`, brackets | The validator may enforce BEM-like names. Scope the naming rule to authored names or relevant templates rather than treating it as a Tailwind compiler. |
| Typo receives no warning | An unknown class could be a valid third-party or user class. IntelliSense is not an exhaustive spelling validator. Confirm a known candidate in generated CSS. |
| `@apply` warning persists after a config edit | Check the language server selected the correct CSS entry, then restart it after changes. Compare with the real build and ensure a missing `@reference` is not being masked. |
| Format on save reorders classes repeatedly | Pick one sorting owner. If using `prettier-plugin-tailwindcss`, check its Prettier compatibility and load it last among cooperating plugins. Point `tailwindStylesheet` at the v4 CSS entry or `tailwindConfig` at the v3 config, relative to the formatter config. |

### Configure linters

Stylelint's `at-rule-no-unknown` should ignore only the Tailwind directives your stylesheet actually uses; keep the rest of the CSS rules active. Add or remove names as you adopt directives:

```json
{
  "rules": {
    "at-rule-no-unknown": [
      true,
      {
        "ignoreAtRules": [
          "apply",
          "config",
          "custom-variant",
          "plugin",
          "reference",
          "slot",
          "source",
          "theme",
          "utility",
          "variant"
        ]
      }
    ]
  }
}
```

For html-validate, keep its normal validation rules and update `class-pattern` to permit Tailwind's colon, slash, arbitrary-value and important syntax. The regex below is a syntax gate, not proof that a utility exists; double every backslash in JSON to avoid `Bad escaped character`. See [HTML validation configuration](https://stackoverflow.com/a/79860078).

```json
{
  "rules": {
    "class-pattern": [
      "error",
      {
        "pattern": "^([a-zA-Z0-9-]+:)*-?[a-zA-Z0-9-]*-([a-zA-Z0-9]+|\\d+(\\.\\d+)?|\\[[^\\]]+\\]|\\(--[^\\)]+\\))?(\\/([a-zA-Z0-9]+|\\d+(\\.\\d+)?|\\[[^\\]]+\\]|\\(--[^\\)]+\\)))?!?$"
      }
    ]
  }
}
```

If only some classes are generated dynamically, an allow-list or a template-specific validator is more precise than a single permissive regex. Keep BEM/kebab rules for hand-authored names elsewhere, and verify that lint runs do not reject valid Tailwind arbitrary values.

Sorting is for readability. It does not change stylesheet precedence. After fixing the editor, verify completion in a real template, a project-specific token and one unrelated CSS file. Confirm the CLI build still works independently.

Evidence: [workspace detection](https://stackoverflow.com/a/79808707), [extension configuration](https://stackoverflow.com/a/79808734), [class functions](https://stackoverflow.com/a/79561483), [twrnc configuration](https://stackoverflow.com/a/79522227), [React](https://stackoverflow.com/a/79581167), [unknown at-rule](https://stackoverflow.com/a/79693787), [typos](https://stackoverflow.com/a/79667278), [HTML validation](https://stackoverflow.com/a/79860078). Docs: [editor setup](https://tailwindcss.com/docs/editor-setup).
