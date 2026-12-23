# Stack Overflow Question 80008985 — Answers

- Question ID: 80008985
- Question title: How to use @theme CSS variables from global.css in React Native Tabs tabBarStyle (NativeWind v5 / Tailwind v4) without duplicating colors?
- Question URL: https://stackoverflow.com/questions/80008985/how-to-use-theme-css-variables-from-global-css-in-react-native-tabs-tabbarstyle
- Question author: Safeya Yasien
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80009077
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/80008985/how-to-use-theme-css-variables-from-global-css-in-react-native-tabs-tabbarstyle/80009077#80009077
- Question author: Safeya Yasien

### Answer Markdown

Tailwind CSS variables declared in `@theme` are intended to make Tailwind utilities available through those variables. If you never use a utility like `text-primary` or `bg-primary` anywhere in your code, the `--color-primary` variable won't be included in the generated CSS, even if you've declared it. You can verify this by inspecting the generated CSS.

If there's a chance you'll need to use the variable directly without referencing it through a Tailwind utility, you should use `@theme static` instead of `@theme`. This ensures that `--color-primary` is always included in the generated CSS and remains available as a CSS custom property, even if you never use it in a utility like `bg-primary`.

* [Trouble with Dynamic Color in Tailwind Component](https://stackoverflow.com/a/79745129/15167500)
* [Generating all CSS variables](https://tailwindcss.com/docs/theme#generating-all-css-variables)

```css
@theme static {
  --color-primary: #081126;
  --color-accent: #ea7a53;
  --color-background: #fff9e3;
}
```

Since the `backgroundColor` property in the `tabBarStyle` object expects a valid CSS color value. On the web, you can use `var(--color-primary)` directly as a CSS color value:

```html
<Tabs
  screenOptions={{
    tabBarStyle: {
      backgroundColor: "var(--color-primary)",
    },
  }}
>
  ...
</Tabs>
```

However, this approach is not guaranteed to work on native platforms (iOS and Android).

NativeWind provides an experimental [`useUnstableNativeVariable()`](https://www.nativewind.dev/docs/api/vars) hook that reads the resolved value of a CSS variable from the current variable context. You can use it to retrieve both colors and pass them to the corresponding React Native props:

```tsx
import { useUnstableNativeVariable } from "nativewind";

function TabLayout() {
  const primary = useUnstableNativeVariable("--color-primary");

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: primary,
        },
      }}
    >
      ...
    </Tabs>
  );
}
```

> The property [`tabBarActiveTintColor`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbaractivetintcolor) and [`tabBarInactiveTintColor`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbarinactivetintcolor) (edit: [`tabBarActiveIndicatorColor`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbaractiveindicatorcolor), [`tabBarRippleColor`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbarripplecolor)) provide the colors for the [`tabBarIcon`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbaricon) and [`tabBarLabel`](https://reactnavigation.org/docs/native-bottom-tab-navigator/#tabbarlabel) which we can specify in the options prop of Tab.screen. You haven't specified that.

* [Setting the property `tabBarActiveTintColor` in `Tab.Navigator` does not work](https://stackoverflow.com/a/71134589/15167500)

```tsx
import { useUnstableNativeVariable } from "nativewind";

function TabLayout() {
  const primary = useUnstableNativeVariable("--color-primary");
  const accent = useUnstableNativeVariable("--color-accent");

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: primary,
          tabBarActiveTintColor: accent,
          tabBarInactiveTintColor: accent,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name={tab.icon} size={32} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
```
