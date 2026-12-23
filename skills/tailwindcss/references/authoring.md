# From a feature request to a maintainable component

Choose the smallest abstraction that has the right consumer. A shorter class list alone is not a reason to create a new API.

| Requirement | First choice | Promote when |
| --- | --- | --- |
| One exact grid track or offset | `grid-cols-[auto_minmax(0,1fr)]`, `top-[17px]` | A repeated design decision needs a named token |
| One finite set of component styles | Map props to complete literal strings | Several components share a public design vocabulary |
| Live measurement or user choice | Validated value in a CSS variable, static utility | A finite list would be more accessible or predictable |
| Repeated markup with behavior | Template partial or framework component | Consumers need a CSS-only contract |
| Reusable declaration or property family | `@utility` or functional `@utility name-*` | Multiple projects need the same package |
| State shared by different utilities | `@custom-variant` | The state belongs on a semantic attribute or native pseudo-class first |
| Markup outside your control | Scoped CSS, tokens, then selective `@apply` | The library exposes a slot or class API |

## Build a capacity meter

Requirement: show used capacity, change color as it fills and animate changes only when appropriate. Keep the meaning in the DOM. If a native `<meter>` meets the design, use it. The custom version below shows where each Tailwind decision belongs.

```css
/* In the app entry, after the Tailwind import */
@theme {
  --color-capacity: #0369a1;
  --color-limit: #b45309;
}

@utility meter-fill {
  inline-size: var(--used, 0%);
  max-inline-size: 100%;
}
```

### Map finite states to classes and continuous values to CSS

```jsx
export function Capacity({ percent }) {
  if (!Number.isFinite(percent)) return <span>Capacity unavailable</span>;
  const used = Math.min(100, Math.max(0, percent));
  const tone = used >= 90 ? "bg-limit" : "bg-capacity";
  return (
    <div>
      <span>Storage used: {used}%</span>
      <div role="meter" aria-label="Storage used" aria-valuenow={used}
           aria-valuemin={0} aria-valuemax={100}
           className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div style={{ "--used": `${used}%` }}
             className={`meter-fill h-full ${tone} motion-safe:transition-[inline-size]`} />
      </div>
    </div>
  );
}
```

- In TSX, type the style as `React.CSSProperties & { "--used": string }`. In HTML templates, bind the same validated percentage to `--used`. Never concatenate untrusted input into a stylesheet.
- The scanner sees both color candidates. It cannot evaluate `` `bg-${tone}` `` or `` `w-[${used}%]` ``. If this is the only meter and logical sizing is unnecessary, `w-(--used)` can replace the custom utility.
- A design with only fixed milestones could use `progress-half` from [functional utilities](extensions.md). Do not manufacture a hundred CSS rules for continuous data.
- For a repeated warning condition, put `data-state="warning"` on the element and use `data-[state=warning]:bg-limit`. Promote to `@custom-variant warning (&[data-state="warning"]);` only if the convention recurs.
- Keep the track and fill together in a component. Copying all classes into `.meter` via `@apply` would not encapsulate the value validation, label or accessibility attributes.

**Acceptance checks:** unavailable is not zero; `-1`, `0`, `89`, `90`, `100` and `101` produce the intended bounds and warning state. Verify both themes, high zoom, reduced motion and a narrow parent. Confirm the production build contains both colors and no per-percentage selectors.

Evidence: [runtime values](https://stackoverflow.com/a/79745137), [progress tokens](https://stackoverflow.com/a/79760469), [when not to apply](https://stackoverflow.com/a/79743713). Docs: [utility-first styling](https://tailwindcss.com/docs/styling-with-utility-classes).
