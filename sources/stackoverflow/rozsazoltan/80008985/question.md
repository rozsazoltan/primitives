# Stack Overflow Question 80008985

- Question ID: 80008985
- Title: How to use @theme CSS variables from global.css in React Native Tabs tabBarStyle (NativeWind v5 / Tailwind v4) without duplicating colors?
- URL: https://stackoverflow.com/questions/80008985/how-to-use-theme-css-variables-from-global-css-in-react-native-tabs-tabbarstyle
- Question author: Safeya Yasien
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m using Expo Router with NativeWind v5 (Tailwind CSS v4). My design tokens are defined once in `global.css` using `@theme`:

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";

@theme {
  --color-primary: #081126;
  --color-accent: #ea7a53;
  --color-background: #fff9e3;
  /* ... */
}
```

In components I can use these with `className="bg-accent"`. But `Tabs` from `expo-router` doesn’t accept `className`; it is styled through `screenOptions` style objects, which need real values:

```tsx
<Tabs
  screenOptions={{
    headerShown: false,
    tabBarStyle: {
      position: "absolute",
      bottom: 25,
      left: 20,
      right: 20,
      elevation: 0,
      backgroundColor: /* I want to use --color-primary here */
    },
  }}
>
  {tabs.map((tab) => (
    <Tabs.Screen
      key={tab.name}
      name={tab.name}
      options={{
        tabBarIcon: ({ color }) => (
          <Ionicons name={tab.icon} size={32} color={/* --color-accent */} />
        ),
      }}
    />
  ))}
</Tabs>
```
