# Stack Overflow Question 79873826

- Question ID: 79873826
- Title: Tailwind CSS variant class not overriding base styles in React component
- URL: https://stackoverflow.com/questions/79873826/tailwind-css-variant-class-not-overriding-base-styles-in-react-component
- Question author: Gabriele Troviso
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m working on a React + TypeScript project using Tailwind CSS (with @layer components and @apply) and I’m facing an issue where a variant modifier class is not overriding styles as expected.

I have this reusable component:

```lang-typescript
export default function ActionTile({
  to,
  tooltip,
  icon,
  variant,
  state,
}: ActionTileProps) {
  const nav = useNavigate();

  const classes = ["tile", variant ? `tile--${variant}` : null]
    .filter(Boolean)
    .join(" ");

  const iconEl = cloneElement(icon, {
    className: ["tile__icon", (icon.props as any)?.className]
      .filter(Boolean)
      .join(" "),
    "aria-hidden": true,
    focusable: "false",
  });

  return (
    <button
      type="button"
      onClick={() => nav(to, state ? { state } : undefined)}
      title={tooltip}
      className={classes}
    >
      {iconEl}
      <span className="tile__label">{tooltip}</span>
    </button>
  );
}
```

The related Tailwind CSS (inside `@layer components`) is:

```lang-css
.tile {
  @apply w-full min-h-24 sm:min-h-28 flex flex-col items-center justify-center
         gap-2 rounded-xl shadow-card transition hover:-translate-y-0.5
         focus-visible:outline-none bg-base-900 focus-visible:ring-2;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08),
              0 10px 30px rgba(15, 23, 42, 0.08);
}

.tile__icon {
  @apply h-9 w-9 sm:h-10 sm:w-10 opacity-90;
}

.tile__label {
  @apply text-xl uppercase tracking-widest font-sport italic;
}

.tile--ang {
  @apply text-ang-500;
}
```

  
The problem is that `tile--ang` does not visually override the tile as expected.

The class is correctly added to the DOM (`class="tile tile--ang"`), but the color doesn’t seem to apply (neither to the text nor to the icon).
