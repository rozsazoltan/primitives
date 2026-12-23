# Stack Overflow case index

Search by error, library, question number or tag (`v4`, `v3`). Read the linked guide first. Each question number also locates `stackoverflow/rozsazoltan/<id>/{question,tags,answer}.md` in the source repository. Links on answer IDs open the original posts by [rozsazoltan](https://stackoverflow.com/users/rozsazoltan?tab=answers). Titles identify the original questions; their authors are credited alongside them. See [Stack Overflow content licensing](https://stackoverflow.com/help/licensing).

Snapshot: 2026-12-22 UTC. Out of 840 questions, 515 had a tag containing `tailwind`. Another 11 matched Tailwind or related library names in the posts or metadata. All 526 questions and 571 answers in this selection are listed once, grouped by primary symptom. `v4` marks all 233 `tailwind-css-4` questions (253 answers); `v3` marks `tailwind-css-3`. A dash means neither tag, not a version inference. The archive has no scores. Multiple answers can reflect updates, incompatible versions or different approaches; do not combine them blindly.

## Archive lookup

If Stack Overflow is blocked (including HTTP 403), unavailable or behind a login, use the GitHub snapshot instead.

1. For a `/q/` link, use the question ID directly. For an `/a/` link, search this index for the exact answer URL and take the `/q/` ID on the same row. The folder name is **never the answer ID**.
2. Open `https://github.com/rozsazoltan/primitives/tree/c46ccf7464670f13eb3c937722f5cc4d4b0a5349/stackoverflow/rozsazoltan/<question_id>/`. Read `question.md` for context, `tags.md` for version clues and `answer.md` for the author's solutions.
3. Match `Answer ID` in `answer.md` if a specific answer was cited. Otherwise review every `## Answer i of N` section. Cite the GitHub file as an archived snapshot, not a live check.

Example: `/a/79403000` maps to [question 79380519](https://github.com/rozsazoltan/primitives/tree/c46ccf7464670f13eb3c937722f5cc4d4b0a5349/stackoverflow/rozsazoltan/79380519). Read the **second** section of [answer.md](https://github.com/rozsazoltan/primitives/blob/c46ccf7464670f13eb3c937722f5cc4d4b0a5349/stackoverflow/rozsazoltan/79380519/answer.md).

## Find a topic

- [Build and delivery](#build-and-delivery)
- [Migration matrix](#migration-matrix)
- [Source detection](#source-detection)
- [Theme and values](#theme-and-values)
- [Extending Tailwind](#extending-tailwind)
- [Cascade and Preflight](#cascade-and-preflight)
- [Variants and queries](#variants-and-queries)
- [Theme switching](#theme-switching)
- [Integration recipes](#integration-recipes)
- [Component ecosystem](#component-ecosystem)
- [Layout and content](#layout-and-content)
- [Visual effects and motion](#visual-effects-and-motion)
- [Editor diagnostics](#editor-diagnostics)
- [Additional CSS citations](#additional-css-citations)

## [Build and delivery](build.md)

### CLI executable, obsolete init or missing config

- – [69662576](https://stackoverflow.com/q/69662576) 'tailwindcss' is not recognized as an internal or external command (SMEET KOTHARI) — [79401979](https://stackoverflow.com/a/79401979)
- v3 [70506975](https://stackoverflow.com/q/70506975) Issues installing Tailwindcss, specifically with "npx tailwindcss init" (Nandril) — [79545848](https://stackoverflow.com/a/79545848)
- v3 [73474335](https://stackoverflow.com/q/73474335) tailwind.config.js file not being generated (B\_BISH) — [79397505](https://stackoverflow.com/a/79397505)
- v4 [79380514](https://stackoverflow.com/q/79380514) Tailwind CSS: "npm error could not determine executable to run" (DHEERAJ KUMAR) — [79380522](https://stackoverflow.com/a/79380522)
- v4 [79386415](https://stackoverflow.com/q/79386415) Error: 'could not determine executable to run' when initializing Tailwind CSS with shadcn/ui (Haflan Nisthar) — [79394751](https://stackoverflow.com/a/79394751)
- v4 [79407595](https://stackoverflow.com/q/79407595) Can't install TailwindCSS 4 standalone (Michael) — [79417968](https://stackoverflow.com/a/79417968)
- v4 [79423561](https://stackoverflow.com/q/79423561) Using TailwindCSS standalone CLI (Sig) — [79423569](https://stackoverflow.com/a/79423569)
- v4 [79498533](https://stackoverflow.com/q/79498533) Tailwind CSS npx command not working—No output, no errors (Likith) — [79498562](https://stackoverflow.com/a/79498562)
- v4 [79537932](https://stackoverflow.com/q/79537932) Tailwind CLI does not generate CSS for all classes (MagicLudo) — [79538263](https://stackoverflow.com/a/79538263)
- v4 [79557551](https://stackoverflow.com/q/79557551) How to configure Tailwind CLI in my project (Queen Lisa) — [79557989](https://stackoverflow.com/a/79557989)

### Vanilla HTML, browser CDN, offline or standalone builds

- – [71948665](https://stackoverflow.com/q/71948665) TailwindCSS IntelliSense not working in VSCode when use Play CDN without more configuration (Siddhant) — [79772442](https://stackoverflow.com/a/79772442)
- – [73855157](https://stackoverflow.com/q/73855157) How to use TailwindCSS without Node.js and npm? (Skull Crasher) — [79805241](https://stackoverflow.com/a/79805241), [79805223](https://stackoverflow.com/a/79805223), [79891577](https://stackoverflow.com/a/79891577)
- – [76048354](https://stackoverflow.com/q/76048354) Tailwind CSS isn't showing up on my browser (dms02) — [76048395](https://stackoverflow.com/a/76048395)
- – [76288651](https://stackoverflow.com/q/76288651) How can use @apply directive with TailwindCSS CDN (Chirag Bhardwaj) — [79613520](https://stackoverflow.com/a/79613520)
- – [76303105](https://stackoverflow.com/q/76303105) How can I use TailwindCSS without internet? (GlitchyTurtle32) — [79691789](https://stackoverflow.com/a/79691789)
- – [76516921](https://stackoverflow.com/q/76516921) How to get TailwindCSS in HTML instead of Node.js (Mateo) — [76516937](https://stackoverflow.com/a/76516937)
- v4 [79394216](https://stackoverflow.com/q/79394216) TailwindCSS v4 Play CDN not working with jQuery (Max Lumnar) — [79394252](https://stackoverflow.com/a/79394252)

### Vite entry, plugin placement and missing output

- – [61949967](https://stackoverflow.com/q/61949967) How do I add tailwindcss to vite version 0 to 3? (not including V4) (Denis Tsoi) — [79538862](https://stackoverflow.com/a/79538862)
- – [77741027](https://stackoverflow.com/q/77741027) How to use TailwindCSS with Vite? (not react or something just vanilla JS) (Gurur Kısaoğlu) — [79880489](https://stackoverflow.com/a/79880489)
- v4 [79383705](https://stackoverflow.com/q/79383705) Cannot build frontend using Vite, TailwindCSS with PostCSS (amos murmu) — [79383884](https://stackoverflow.com/a/79383884)
- – [79421166](https://stackoverflow.com/q/79421166) TailwindCSS styling is not applied (kerner1000) — [79421171](https://stackoverflow.com/a/79421171)
- – [79429572](https://stackoverflow.com/q/79429572) Whenever I run my React-Vite it says \[plugin:vite:esbuild\] The service is no longer running (Ayanfe TWEG) — [79430130](https://stackoverflow.com/a/79430130)
- – [79440161](https://stackoverflow.com/q/79440161) Error when adding Tailwind CSS to an existing React - vite project (Harshana) — [79440185](https://stackoverflow.com/a/79440185)
- v4 [79455257](https://stackoverflow.com/q/79455257) My Tailwind CSS does not showing color, boxes or anything. Its just plain (Aphrodite) — [79455451](https://stackoverflow.com/a/79455451)
- v4 [79480630](https://stackoverflow.com/q/79480630) How do I properly integrate Tailwind CSS with PostCSS in a Vite + React project? (Daniel Giathi) — [79480663](https://stackoverflow.com/a/79480663)
- v4 [79529583](https://stackoverflow.com/q/79529583) I installed tailwindcss and tried to start dev server but it gives me an error instead on react (Victor Keuchler) — [79529619](https://stackoverflow.com/a/79529619)
- – [79617431](https://stackoverflow.com/q/79617431) React + Vite + TailwindCSS application is not building (Kuba Bujak) — [79617437](https://stackoverflow.com/a/79617437)
- v4 [79819910](https://stackoverflow.com/q/79819910) Tailwind CSS v4 Vite plugin through npm:vite Can't resolve 'tailwindcss' error (トロイ) — [79819914](https://stackoverflow.com/a/79819914)
- v4 [79883073](https://stackoverflow.com/q/79883073) Vite not building Tailwind v4 CSS (Jason Ye) — [79883322](https://stackoverflow.com/a/79883322)

### Vite peer ranges, aliases and Vite+

- v4 [79677732](https://stackoverflow.com/q/79677732) Installing the TailwindCSS Vite plugin with Vite 7 - peer vite@"^5.2.0 \|\| ^6" from @tailwindcss/vite@4.1 (rozsazoltan) — [79677733](https://stackoverflow.com/a/79677733)
- v4 [79879525](https://stackoverflow.com/q/79879525) Installing the TailwindCSS Vite plugin with Vite 8 - peer vite@"^5.2.0 \|\| ^6 \|\| ^7" from @tailwindcss/vite@4.1 (rozsazoltan) — [79879526](https://stackoverflow.com/a/79879526)
- v4 [79910285](https://stackoverflow.com/q/79910285) pnpm reports incorrect peer dependency version warning when \`vite\` is aliased to \`@voidzero-dev/vite-plus-core\` by Vite+ (rozsazoltan) — [79910286](https://stackoverflow.com/a/79910286), [79912612](https://stackoverflow.com/a/79912612), [79912585](https://stackoverflow.com/a/79912585)

### PostCSS plugin API, old PostCSS 8 errors and module formats

- – [64925926](https://stackoverflow.com/q/64925926) Error: PostCSS plugin tailwindcss requires PostCSS 8 (Niklas Forst) — [79418038](https://stackoverflow.com/a/79418038)
- – [69761621](https://stackoverflow.com/q/69761621) PostCSS error "tailwindcss requires PostCSS 8" when npm start (Chi) — [79918971](https://stackoverflow.com/a/79918971)
- – [70348856](https://stackoverflow.com/q/70348856) Error: PostCSS plugin tailwindcss requires PostCSS 8(update v2 to v3) (MAGICK) — [79418050](https://stackoverflow.com/a/79418050)
- v4 [79414988](https://stackoverflow.com/q/79414988) Internal server error: \[postcss\] It looks like you're trying to use tailwindcss directly as a PostCSS plugin (Iim Abdul Karim) — [79415114](https://stackoverflow.com/a/79415114)
- v3 [79442793](https://stackoverflow.com/q/79442793) Unable to get desired output for reactjs frontend project as css and fontawesome icons aren't working while running on browser (Dronal Bhardwaj) — [79442801](https://stackoverflow.com/a/79442801)
- – [79498186](https://stackoverflow.com/q/79498186) Tailwind Installing error with internal server error with postcss config (Dipesh) — [79498197](https://stackoverflow.com/a/79498197)
- v4 [79498214](https://stackoverflow.com/q/79498214) How to fix Tailwind PostCSS plugin error? (Lewis) — [79498290](https://stackoverflow.com/a/79498290)
- – [79502552](https://stackoverflow.com/q/79502552) Unknown word "use strict" error by upgrading TailwindCSS from v3 to v4 (oliver) — [79502766](https://stackoverflow.com/a/79502766)
- v4 [79514916](https://stackoverflow.com/q/79514916) postcss-import: /node\_modules/tailwindcss/lib/index.js:1:1: Unknown word "use strict" (kpg) — [79515196](https://stackoverflow.com/a/79515196)
- – [79520965](https://stackoverflow.com/q/79520965) TailwindCSS PostCSS Build Error: Cannot read properties of undefined (reading 'blocklist') (user25669822) — [79520989](https://stackoverflow.com/a/79520989)
- – [79566892](https://stackoverflow.com/q/79566892) Tailwind CSS classes not applying in Next.js 15 app using Turbopack (Adriano Faletar) — [79566993](https://stackoverflow.com/a/79566993)
- v4 [79615955](https://stackoverflow.com/q/79615955) "Cannot read properties of undefined (reading 'input')" error (Marco Wagner) — [79616332](https://stackoverflow.com/a/79616332)
- v4 [79675495](https://stackoverflow.com/q/79675495) Invalid PostCSS Plugin found using TailwindCSS 4 and Vitest (JoeTidee) — [79676077](https://stackoverflow.com/a/79676077)

### webpack, Mix, Parcel and Rspack loaders

- v3 [70750329](https://stackoverflow.com/q/70750329) Mix compile error when added \`require('tailwindcss')\` to webpack.config.js (Timothy Davis) — [79808775](https://stackoverflow.com/a/79808775)
- – [76342959](https://stackoverflow.com/q/76342959) Tailwindcss in webpack configuration not getting applied (infodev) — [79402912](https://stackoverflow.com/a/79402912)
- v4 [79399489](https://stackoverflow.com/q/79399489) Laravel Mix don't build with Tailwind v4 (Martin Paul) — [79402893](https://stackoverflow.com/a/79402893)
- v4 [79424674](https://stackoverflow.com/q/79424674) Unexpected token CloseSquareBracket error with TailwindCSS v4 and Parcel (Vatshal Negi) — [79424690](https://stackoverflow.com/a/79424690)
- v4 [79441153](https://stackoverflow.com/q/79441153) Pre-transform error DaisyUI v5 with TailwindCSS v4 using Rspack, PostCSS (Ismael Álvarez) — [79441166](https://stackoverflow.com/a/79441166)
- v4 [79882631](https://stackoverflow.com/q/79882631) How can TailwindCSS be installed and used in Webpack without PostCSS? (rozsazoltan) — [79882632](https://stackoverflow.com/a/79882632)

### Native binaries, Lightning CSS and target transforms

- v4 [79497908](https://stackoverflow.com/q/79497908) Error: Cannot find module '../lightningcss.win32-x64-msvc.node' (Hiba Youssef) — [79497920](https://stackoverflow.com/a/79497920)
- v4 [79589675](https://stackoverflow.com/q/79589675) Tailwind CSS 4.2.2 not working with Ruby on Rails 8.0.2 on old mac (user30356383) — [79590150](https://stackoverflow.com/a/79590150)
- v4 [79829663](https://stackoverflow.com/q/79829663) OKLCH colors are converted to LAB colors when I start using Rolldown-Vite instead of Vite (rozsazoltan) — [79829664](https://stackoverflow.com/a/79829664)
- v4 [79882598](https://stackoverflow.com/q/79882598) Error: Cannot find module '../lightningcss.win32-x64-msvc.node' with two different LightningCSS versions, TailwindCSS does not work (rozsazoltan) — [79882612](https://stackoverflow.com/a/79882612), [79882607](https://stackoverflow.com/a/79882607), [79882599](https://stackoverflow.com/a/79882599)

## [Migration matrix](migration.md)

### Upgrade steps, missing JS config and changed directives

- – [76660163](https://stackoverflow.com/q/76660163) CSS from tailwind.admin.config.js not overriding tailwind.config.js when using @config directive (Phong Vũ) — [76660346](https://stackoverflow.com/a/76660346)
- v4 [79380519](https://stackoverflow.com/q/79380519) How to upgrade TailwindCSS? (Nathan30) — [79380559](https://stackoverflow.com/a/79380559), [79403000](https://stackoverflow.com/a/79403000)
- – [79425047](https://stackoverflow.com/q/79425047) sv@0.6.21 not generating a tailwind.config.js file - problem with UI libraries (user19895484) — [79425115](https://stackoverflow.com/a/79425115)
- – [79436696](https://stackoverflow.com/q/79436696) Troubleshooting Tailwind CSS Responsiveness Issues (Diellza Behadini) — [79479274](https://stackoverflow.com/a/79479274)
- v4 [79450336](https://stackoverflow.com/q/79450336) How can I setup tailwind.config.js with Angular & TailwindCSS v4 application (komal sai) — [79454536](https://stackoverflow.com/a/79454536)
- – [79460077](https://stackoverflow.com/q/79460077) react, typescript, tailwind + npm & vite - styles from tailwind config do not work (markCos0) — [79461617](https://stackoverflow.com/a/79461617)
- v4 [79491954](https://stackoverflow.com/q/79491954) Astro to Tailwind v4 migration - The configuration file at ./tailwind.config.ts could not be automatically migrated (marko kraljevic) — [79492285](https://stackoverflow.com/a/79492285)
- – [79508016](https://stackoverflow.com/q/79508016) My react and tailwind app are applying the class but the style does not change (Luckkks) — [79511050](https://stackoverflow.com/a/79511050)
- v4 [79509973](https://stackoverflow.com/q/79509973) Tailwind CSS not generating standard utility classes however arbitrary classes working fine (xantin) — [79509987](https://stackoverflow.com/a/79509987)
- – [79513980](https://stackoverflow.com/q/79513980) Regarding no tailwind config in nextjs project (Mayank Saxena) — [79514321](https://stackoverflow.com/a/79514321), [79514163](https://stackoverflow.com/a/79514163)
- v4 [79564712](https://stackoverflow.com/q/79564712) Why aren't my custom styles from tailwind.config.ts applied in a Next.js 15 project with tailwindcss 4.1.3? (Sergey F) — [79565795](https://stackoverflow.com/a/79565795)
- – [79585823](https://stackoverflow.com/q/79585823) How to migrate tailwind.config.ts with tw-colors from Tailwind CSS v3 to v4 in a Next.js 15 project? (Chandima Maduwantha) — [79589028](https://stackoverflow.com/a/79589028)
- – [79616620](https://stackoverflow.com/q/79616620) Why @tailwind utilities; stopped working all of sudden? (Rox) — [79616764](https://stackoverflow.com/a/79616764), [79617573](https://stackoverflow.com/a/79617573)
- v4 [79626541](https://stackoverflow.com/q/79626541) FilamentPHP cannot find module tailwind.config.preset with TailwindCSS v4 (subIT) — [79626637](https://stackoverflow.com/a/79626637)
- v4 [79628732](https://stackoverflow.com/q/79628732) Why does using @theme with TailwindCSS v4.1 breaks my complete styling done from default TailwindCSS (Hardik Chudasama) — [79628866](https://stackoverflow.com/a/79628866)
- v4 [79707732](https://stackoverflow.com/q/79707732) tailwind css version 3 to 4 upgrade (ANANTHU C) — [79707869](https://stackoverflow.com/a/79707869)
- v4 [79810250](https://stackoverflow.com/q/79810250) React TailwindCSS only rendering in mobile view in production (myers96) — [79810289](https://stackoverflow.com/a/79810289)

### Legacy directives split across files

- – [72730384](https://stackoverflow.com/q/72730384) @layer utilities is used but no matching @tailwind utilities directive is present (Malus Jan) — [79409181](https://stackoverflow.com/a/79409181)
- – [79779356](https://stackoverflow.com/q/79779356) @layer base is used but no matching @tailwind base directive is present (Piszczek) — [79779436](https://stackoverflow.com/a/79779436)

### Prefix syntax, negative values and partial imports

- – [70872188](https://stackoverflow.com/q/70872188) How can I use negative utility classes like -top-4 when I have a custom prefix defined (e.g., tw-)? (user18042993) — [79680897](https://stackoverflow.com/a/79680897)
- v4 [79394208](https://stackoverflow.com/q/79394208) How to add tw- prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4? (Sonali) — [79411170](https://stackoverflow.com/a/79411170)
- v4 [79568691](https://stackoverflow.com/q/79568691) TailwindCSS v4 does not generate certain styles when using prefix (user435421) — [79569392](https://stackoverflow.com/a/79569392)
- v4 [79903721](https://stackoverflow.com/q/79903721) \`prefix()\` does not work for \`tailwindcss/utilities.css\` when preflight and theme are excluded (Phong Vũ) — [79903966](https://stackoverflow.com/a/79903966)

### Removed opacity utilities or newer minor required

- v4 [79705011](https://stackoverflow.com/q/79705011) The bg-opacity-\* utility no longer exists as of v4 - how could it still be created? (rozsazoltan) — [79705012](https://stackoverflow.com/a/79705012)
- v4 [79777934](https://stackoverflow.com/q/79777934) "\`@source\` paths must be quoted" is the error message I get when I try to use \`@source inline\` safelist (rozsazoltan) — [79777935](https://stackoverflow.com/a/79777935)
- v4 [79891713](https://stackoverflow.com/q/79891713) New TailwindCSS v4 utilities are not working in v4.1, even though the documentation lists them (rozsazoltan) — [79891714](https://stackoverflow.com/a/79891714)
- v4 [79934690](https://stackoverflow.com/q/79934690) How can I group Tailwind CSS v4 @variant rules? (rozsazoltan) — [79934691](https://stackoverflow.com/a/79934691)

## [Source detection](sources.md)

### Runtime strings, API data, JSX and Liquid

- – [69687530](https://stackoverflow.com/q/69687530) How to build dynamically class names with Tailwind CSS (Wesley Janse) — [79745137](https://stackoverflow.com/a/79745137)
- – [72499293](https://stackoverflow.com/q/72499293) Passing dynamic arbitrary values not working via JavaScript variables (Ezra Butler) — [79798598](https://stackoverflow.com/a/79798598)
- v3 [73186053](https://stackoverflow.com/q/73186053) next js - the style of the tailwind class i get from API doesnt apply on my element (Saman) — [79838925](https://stackoverflow.com/a/79838925)
- – [75852201](https://stackoverflow.com/q/75852201) TailwindCSS classes in React Components (Felix Heox) — [79418141](https://stackoverflow.com/a/79418141)
- – [76353036](https://stackoverflow.com/q/76353036) Trouble with Dynamic Color in Tailwind Component (Wamz) — [79745129](https://stackoverflow.com/a/79745129)
- – [77769851](https://stackoverflow.com/q/77769851) NextJS - Most Tailwind classes work... but not all (Enrique Moreno Tent) — [77769888](https://stackoverflow.com/a/77769888)
- – [77984200](https://stackoverflow.com/q/77984200) Why is there an error when passing an object consisting of a file path to the image and setting in bg-\[url()\] tailwindcss? (MoosaZK) — [79543088](https://stackoverflow.com/a/79543088)
- v3 [79220958](https://stackoverflow.com/q/79220958) Tailwind removes dynamically generated classes when using utilities like cn and custom prefixes (Misha Nesteruk) — [79571304](https://stackoverflow.com/a/79571304)
- – [79394071](https://stackoverflow.com/q/79394071) conditionally use utility class in tailwind css (qfwfq) — [79394126](https://stackoverflow.com/a/79394126)
- v4 [79603522](https://stackoverflow.com/q/79603522) Can Tailwind CSS work with dynamic Shopify liquid variables? (Sheldon) — [79605313](https://stackoverflow.com/a/79605313)
- – [79621341](https://stackoverflow.com/q/79621341) How to use a variable from a script tag in Astro component in the HTML of the same Astro component (meez) — [79621354](https://stackoverflow.com/a/79621354)
- v4 [79633780](https://stackoverflow.com/q/79633780) Tailwind dont recognize className and dont generate css (Daniyar) — [79633790](https://stackoverflow.com/a/79633790)
- – [79718853](https://stackoverflow.com/q/79718853) Tailwind 3 not recognizing width/height rules when elements are loaded dynamically (BoundForGlory) — [79718905](https://stackoverflow.com/a/79718905)
- v4/v3 [79769249](https://stackoverflow.com/q/79769249) How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML? (rozsazoltan) — [79769250](https://stackoverflow.com/a/79769250)
- – [79782347](https://stackoverflow.com/q/79782347) why hover:bg-${color}-500 as hover:bg-green-500 (Manas Kalamkar) — [79782350](https://stackoverflow.com/a/79782350)
- – [79850778](https://stackoverflow.com/q/79850778) Tailwind height from array not working in Next.js (Sak G) — [79851120](https://stackoverflow.com/a/79851120)
- – [79873562](https://stackoverflow.com/q/79873562) Tailwind CSS generates incorrect compiled CSS for escaped characters of JavaScript strings (rozsazoltan) — [79873563](https://stackoverflow.com/a/79873563), [79873579](https://stackoverflow.com/a/79873579)

### Explicit lists, safelists and raw HTML

- v3 [70597881](https://stackoverflow.com/q/70597881) Exclude a class being tree-shaken by Tailwind (Jonathan) — [79745895](https://stackoverflow.com/a/79745895)
- – [71105150](https://stackoverflow.com/q/71105150) Add Tailwind CSS classes manually without pre-declaration in HTML code (LAURENZ LENÜSCH) — [79868437](https://stackoverflow.com/a/79868437)
- v3 [71186718](https://stackoverflow.com/q/71186718) Force Tailwind to include some classes in build phase (Gabriele Muscas) — [79650870](https://stackoverflow.com/a/79650870)
- v3 [71456411](https://stackoverflow.com/q/71456411) How to stop TailwindCSS from deleting unused styles (Mostafa Said) — [79868718](https://stackoverflow.com/a/79868718)
- v3 [71621333](https://stackoverflow.com/q/71621333) Generating TailwindCSS JS-based safelist with function? (christian) — [79839736](https://stackoverflow.com/a/79839736)
- v4 [79323991](https://stackoverflow.com/q/79323991) How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names? (radzi0\_0) — [79406229](https://stackoverflow.com/a/79406229), [79478878](https://stackoverflow.com/a/79478878)
- v4 [79615792](https://stackoverflow.com/q/79615792) Make TailwindCSS V4 not ignore CSS files (Lvasche) — [79615795](https://stackoverflow.com/a/79615795)
- – [79720281](https://stackoverflow.com/q/79720281) How can I build TailwindCSS from an HTML string? (yep shushi) — [79720608](https://stackoverflow.com/a/79720608)
- – [79901195](https://stackoverflow.com/q/79901195) How to use tailwind css classes inside WP page content? (Randy Listrud) — [79901209](https://stackoverflow.com/a/79901209)

### Ignored dependencies, external paths and workspace roots

- v3 [71695814](https://stackoverflow.com/q/71695814) TailwindCSS does not discover class names used in the NPM package (dave izon) — [79433685](https://stackoverflow.com/a/79433685)
- – [79503340](https://stackoverflow.com/q/79503340) how to install tailwindcss in monorepo like turborepo (Dksinha) — [79503453](https://stackoverflow.com/a/79503453)
- v4 [79542050](https://stackoverflow.com/q/79542050) TailwindCSS v4 does not apply styles in packages/components (chrilleweb) — [79542066](https://stackoverflow.com/a/79542066)
- v4 [79640891](https://stackoverflow.com/q/79640891) Detection of an external (non-package, static) source outside the project (user21318788) — [79644284](https://stackoverflow.com/a/79644284)
- v4 [79648792](https://stackoverflow.com/q/79648792) External components lib source from v4 (T00rk) — [79649921](https://stackoverflow.com/a/79649921)
- v4 [79694693](https://stackoverflow.com/q/79694693) Is "git init" required when using the TailwindCSS v4 Vite plugin? (rozsazoltan) — [79694694](https://stackoverflow.com/a/79694694)
- v4 [79772778](https://stackoverflow.com/q/79772778) How to make \`@import\`-like package references with \`@source\` for UI package (rozsazoltan) — [79772779](https://stackoverflow.com/a/79772779)
- v4 [79797462](https://stackoverflow.com/q/79797462) How to properly configure Tailwind v4 with @tailwindcss/vite in a monorepo for shared UI components? (Amin) — [79797567](https://stackoverflow.com/a/79797567)

### Published component code vs compiled CSS

- – [75985749](https://stackoverflow.com/q/75985749) React components library with tailwind and obfuscated class names (Fausto Sanchez) — [79743198](https://stackoverflow.com/a/79743198)
- – [79442528](https://stackoverflow.com/q/79442528) TailwindCSS Styles Not Applying in Vite Component Library (Zaid Masri) — [79442753](https://stackoverflow.com/a/79442753)
- v4 [79494055](https://stackoverflow.com/q/79494055) How to avoid css bloat when using a tailwindcss component library? (wuarmin) — [79571509](https://stackoverflow.com/a/79571509)
- – [79574715](https://stackoverflow.com/q/79574715) How to bundle Tailwind CSS styles in Published Component Library? (Yahia) — [79574802](https://stackoverflow.com/a/79574802)
- – [79706582](https://stackoverflow.com/q/79706582) Tailwind styles not applying when publishing React component library with Rollup (Andrian) — [79706635](https://stackoverflow.com/a/79706635)
- v4 [79745571](https://stackoverflow.com/q/79745571) How to package a standalone Tailwind v4 component (with tsup) without conflicting with host app styles? (Muhammad Sikandar Subhani) — [79745662](https://stackoverflow.com/a/79745662)
- v4 [79820754](https://stackoverflow.com/q/79820754) Shipping a UI package alongside projects in a monorepo (rozsazoltan) — [79820755](https://stackoverflow.com/a/79820755)
- v4 [79889680](https://stackoverflow.com/q/79889680) How to handle @source for a React UI Library in production? (brainlesslukas) — [79889704](https://stackoverflow.com/a/79889704)

### Excess output, splitting bundles and disabling detection

- – [74979020](https://stackoverflow.com/q/74979020) Convert TailwindCSS to native CSS? (Matthew Verstraete) — [79414154](https://stackoverflow.com/a/79414154), [79284036](https://stackoverflow.com/a/79284036)
- v4 [79424838](https://stackoverflow.com/q/79424838) Unused classes and variables are included in the native CSS output of Tailwind (rozsazoltan) — [79424839](https://stackoverflow.com/a/79424839)
- v4 [79426231](https://stackoverflow.com/q/79426231) CSS files have a lot of unwanted code after running npm run build (Sanket P Bhamre) — [79426248](https://stackoverflow.com/a/79426248)
- v4 [79438289](https://stackoverflow.com/q/79438289) How to remove unused colors during build? (Justin) — [79438630](https://stackoverflow.com/a/79438630)
- v4 [79530232](https://stackoverflow.com/q/79530232) How to remove unused Tailwindcss v4 classes when building a library with Vite? (Ebraheem Al-hetari) — [79530290](https://stackoverflow.com/a/79530290)
- v4 [79535777](https://stackoverflow.com/q/79535777) How can generate separate CSS files for different sections in TailwindCSS v4 without using the content setting? (J.doe) — [79535922](https://stackoverflow.com/a/79535922)
- v4 [79569709](https://stackoverflow.com/q/79569709) TailwindCSS v4 generates bloated CSS with styles not used in the project (user435421) — [79570180](https://stackoverflow.com/a/79570180)
- v4 [79799492](https://stackoverflow.com/q/79799492) All components from the UI package are included in the project's generated CSS, but I don't use every component (rozsazoltan) — [79799493](https://stackoverflow.com/a/79799493)
- v4 [79828901](https://stackoverflow.com/q/79828901) Disable automatic source detection when use \`@tailwind utilities\` (rozsazoltan) — [79830469](https://stackoverflow.com/a/79830469)
- v4 [79947797](https://stackoverflow.com/q/79947797) TailwindCSS CLI v4.3.0 is generating boilerplate classes (Thomas the Programmer) — [79947847](https://stackoverflow.com/a/79947847), [79950202](https://stackoverflow.com/a/79950202), [79948336](https://stackoverflow.com/a/79948336)

### Watched output, hot reload cycles and ignored changes

- – [78909015](https://stackoverflow.com/q/78909015) Vite HMR update CSS file with Internal Server Error (rozsazoltan) — [78909016](https://stackoverflow.com/a/78909016)
- – [79406769](https://stackoverflow.com/q/79406769) Laravel Mix keeps compiling every second without stop with Tailwind v4 (Dalton) — [79406778](https://stackoverflow.com/a/79406778)
- v4 [79483144](https://stackoverflow.com/q/79483144) Page hot-update by Vite when send axios request and using @tailwindcss/vite plugin (Dananime) — [79483201](https://stackoverflow.com/a/79483201), [79877696](https://stackoverflow.com/a/79877696)
- – [79631553](https://stackoverflow.com/q/79631553) Static resource not being hotloaded (Birch) — [79631635](https://stackoverflow.com/a/79631635)

## [Theme and values](theme.md)

### Theme tokens, JS values, aliases, scope and output

- – [64872861](https://stackoverflow.com/q/64872861) How to use CSS variables with Tailwind CSS (Armando Guarino) — [79546876](https://stackoverflow.com/a/79546876)
- – [67276977](https://stackoverflow.com/q/67276977) Can tailwind colors be referenced from CSS? (Naresh) — [79544850](https://stackoverflow.com/a/79544850)
- v3 [75147330](https://stackoverflow.com/q/75147330) How to use custom CSS colors in my tailwind preset? (Louis Emard) — [79838937](https://stackoverflow.com/a/79838937)
- v4 [79466276](https://stackoverflow.com/q/79466276) Tailwind v4 CSS Variables Not Recognized when bundled (Tomas Duarte) — [79467045](https://stackoverflow.com/a/79467045)
- v4 [79525926](https://stackoverflow.com/q/79525926) How to log theme values in a Next.js app using TailwindCSS 4? (GʀᴜᴍᴘʏCᴀᴛ) — [79527142](https://stackoverflow.com/a/79527142)
- v4 [79566452](https://stackoverflow.com/q/79566452) TailwindCSS v4 not picking classes (Sabeer Waqas) — [79566510](https://stackoverflow.com/a/79566510)
- v4 [79570791](https://stackoverflow.com/q/79570791) How to use theme configuration in newer css first approach of Tailwind (Balaji Venkatraman) — [79570803](https://stackoverflow.com/a/79570803)
- v4 [79688769](https://stackoverflow.com/q/79688769) How to handle variable mappings with Tailwind 4.\*? (Tim) — [79688787](https://stackoverflow.com/a/79688787)
- v3 [79689061](https://stackoverflow.com/q/79689061) Color overrides in theme.extend.colors not applying to aliased classes in config (cc3) — [79689073](https://stackoverflow.com/a/79689073)
- v4 [79690477](https://stackoverflow.com/q/79690477) How can I group namespaces by component, such as --btn-text and --btn-bg instead of --color-btn-text and --color-btn-bg? (rozsazoltan) — [79690478](https://stackoverflow.com/a/79690478)
- v4 [79691837](https://stackoverflow.com/q/79691837) How to override theme variables in TailwindCSS v4 - @theme vs @layer theme vs :root (rozsazoltan) — [79691838](https://stackoverflow.com/a/79691838), [79691842](https://stackoverflow.com/a/79691842)
- v4 [79692652](https://stackoverflow.com/q/79692652) When should I use \`\*\` and when should I use \`:root, :host\` as the parent selector? (rozsazoltan) — [79692653](https://stackoverflow.com/a/79692653)
- v4 [79695218](https://stackoverflow.com/q/79695218) Custom colors are not working as expected, despite the CSS-first declaration (Lulceltech) — [79695235](https://stackoverflow.com/a/79695235)
- v4 [79705933](https://stackoverflow.com/q/79705933) Should I use \`@theme\` or \`@theme inline\`? (rozsazoltan) — [79705934](https://stackoverflow.com/a/79705934)
- v4 [79722194](https://stackoverflow.com/q/79722194) bg-muted not working in Tailwind CSS v4 with custom CSS variables (sameerdayer) — [79724947](https://stackoverflow.com/a/79724947)
- v4 [79740478](https://stackoverflow.com/q/79740478) TailwindCSS custom color not working in Next.js (Sophie L.) — [79740718](https://stackoverflow.com/a/79740718)
- v4 [79742245](https://stackoverflow.com/q/79742245) How can I reference \`@theme\` values without using variables, by reusing the value statically? (rozsazoltan) — [79742246](https://stackoverflow.com/a/79742246)
- – [79793777](https://stackoverflow.com/q/79793777) tailwind does not use CSS variables I defined in global.css (seena) — [79793781](https://stackoverflow.com/a/79793781)
- – [79829720](https://stackoverflow.com/q/79829720) tailwind classes are loaded but coloring css variables no applied (kobi shunak) — [79830069](https://stackoverflow.com/a/79830069)

### Color spaces, HSL channels and invalid color names

- v3 [70754961](https://stackoverflow.com/q/70754961) Force tailwind to use compatible rgb() syntax? (henrikl) — [79418094](https://stackoverflow.com/a/79418094)
- v3 [79422451](https://stackoverflow.com/q/79422451) How to change Tailwind's color format? (moonstar-x) — [79422817](https://stackoverflow.com/a/79422817)
- – [79426266](https://stackoverflow.com/q/79426266) Using inherit as value in Tailwind v4 doesn't work (Chrillewoodz) — [79426358](https://stackoverflow.com/a/79426358)
- v3 [79442928](https://stackoverflow.com/q/79442928) Tailwind purging styles which are being used (Divyansh Kumar) — [79442935](https://stackoverflow.com/a/79442935)
- v3 [79547294](https://stackoverflow.com/q/79547294) hsl(var(--color-name)) not working; how to convert oklch to hsl? (isnintendo) — [79547757](https://stackoverflow.com/a/79547757)
- v4 [79593641](https://stackoverflow.com/q/79593641) Tailwind CSS custom colors and standard colors not working in Next.js 15 project (ryuma) — [79593743](https://stackoverflow.com/a/79593743)
- v4 [79597331](https://stackoverflow.com/q/79597331) How to use hsl() function in tailwind @theme directive (Skunka) — [79597344](https://stackoverflow.com/a/79597344)
- v4 [79666275](https://stackoverflow.com/q/79666275) Theme can't use naming like "--color-0507EB" (Maulana Rahman Nur) — [79666383](https://stackoverflow.com/a/79666383)

### Import order, local fonts, Geist, Next and Nuxt font loaders

- – [60854215](https://stackoverflow.com/q/60854215) How to use local font family with TailwindCSS (Question3r) — [79842832](https://stackoverflow.com/a/79842832)
- – [79401500](https://stackoverflow.com/q/79401500) Inter font not working on Safari and causing strange spacing (Giuliano Maradei) — [79401892](https://stackoverflow.com/a/79401892)
- – [79550919](https://stackoverflow.com/q/79550919) Custom local font works locally in Next.js but not on Vercel deployment (John Han) — [79551119](https://stackoverflow.com/a/79551119)
- v4 [79558770](https://stackoverflow.com/q/79558770) Adding Custom Font from local to Next.js 15 and Tailwind CSS 4 (user30123003) — [79559105](https://stackoverflow.com/a/79559105)
- v4 [79575054](https://stackoverflow.com/q/79575054) Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React (Paul Martinez) — [79575119](https://stackoverflow.com/a/79575119)
- – [79598119](https://stackoverflow.com/q/79598119) @import must precede all other statements (besides @charset or empty @layer) (Micah Nyakango) — [79598392](https://stackoverflow.com/a/79598392)
- v4 [79616396](https://stackoverflow.com/q/79616396) How do I add Geist from the npm package to TailwindCSS 4? (SidKumarSingh) — [79616402](https://stackoverflow.com/a/79616402)
- v4 [79628481](https://stackoverflow.com/q/79628481) CSS-first Google Font declaration doesn't work with @theme (Aarav Raj) — [79628631](https://stackoverflow.com/a/79628631)
- – [79681828](https://stackoverflow.com/q/79681828) How to change the default font for entire Angular project? (João Morais) — [79683264](https://stackoverflow.com/a/79683264)
- v4 [79694773](https://stackoverflow.com/q/79694773) How to create custom font classes in Tailwind CLI? (idknojust) — [79694778](https://stackoverflow.com/a/79694778)
- v4 [79863796](https://stackoverflow.com/q/79863796) How to correctly define next/font in Next.js Pages Router with Tailwind v4's in-css configuration? (Qwerty) — [79863807](https://stackoverflow.com/a/79863807)
- v4 [79878969](https://stackoverflow.com/q/79878969) Nuxt Fonts does not generate the correct \`@font-face\` when the font is set as the default font in TailwindCSS v4 (rozsazoltan) — [79997270](https://stackoverflow.com/a/79997270), [79878970](https://stackoverflow.com/a/79878970)
- v4 [79879288](https://stackoverflow.com/q/79879288) Nuxt Fonts with TailwindCSS v4 not loaded if using \`@theme inline\` instead of \`@theme\` (rozsazoltan) — [79879293](https://stackoverflow.com/a/79879293), [79879289](https://stackoverflow.com/a/79879289)

### Spacing, margin overrides, math and fixed values

- – [65976223](https://stackoverflow.com/q/65976223) How to use calc() in tailwind CSS? (kob003) — [79546693](https://stackoverflow.com/a/79546693)
- v4 [79518092](https://stackoverflow.com/q/79518092) Tailwindcss V4 How To Override Only Margin (starter\_dev) — [79518140](https://stackoverflow.com/a/79518140)
- – [79758901](https://stackoverflow.com/q/79758901) Why don’t Tailwind fractional spacing classes like mr-1.5 apply in my project, while mr-1 and mr-2 work? (Olivér Raisz) — [79758931](https://stackoverflow.com/a/79758931), [79758955](https://stackoverflow.com/a/79758955)
- v4 [79811599](https://stackoverflow.com/q/79811599) The \`max-w-prose\` utility works with the value 65ch, but it’s not documented and cannot be disabled even with \`--spacing-prose: initial;\` (rozsazoltan) — [79811600](https://stackoverflow.com/a/79811600)

### Design tools, JSON and preset conversion

- – [79516555](https://stackoverflow.com/q/79516555) How to Install Tailwind CSS and Implement Figma Design Tokens in Optimizely CMS? (Jay Thakkar) — [79516861](https://stackoverflow.com/a/79516861)
- v4 [79554666](https://stackoverflow.com/q/79554666) Tailwind CSS v4 - Importing JSON colors into @theme variables (Michel Merheb) — [79554948](https://stackoverflow.com/a/79554948), [79554917](https://stackoverflow.com/a/79554917)
- – [79561509](https://stackoverflow.com/q/79561509) Add custom theme spacing to unocss for tailwind 4 preset (Arseniy) — [79561728](https://stackoverflow.com/a/79561728)

## [Extending Tailwind](extensions.md)

### Unknown utilities and component stylesheet context

- – [72443353](https://stackoverflow.com/q/72443353) How do I use tailwindcss @apply directive inside a svelte component \<style\> (Nikolay Dyankov) — [79545120](https://stackoverflow.com/a/79545120)
- – [77443221](https://stackoverflow.com/q/77443221) Cannot apply unknown utility class \`border-border\` - the \`border-border\` class does not exist per TailwindCSS; even if I manually define it as a class (Ahammed Nibras) — [79485966](https://stackoverflow.com/a/79485966)
- v3 [79427624](https://stackoverflow.com/q/79427624) Cannot apply unknown utility class rounded-r-lg, but it's a valid TailwindCSS class (dennis\_10-33) — [79427728](https://stackoverflow.com/a/79427728)
- – [79545831](https://stackoverflow.com/q/79545831) Tailwind is not getting applied to individual components (Sainath Shetty) — [79545886](https://stackoverflow.com/a/79545886), [79545877](https://stackoverflow.com/a/79545877)
- v4 [79577507](https://stackoverflow.com/q/79577507) Tailwind 4 Utilities Failing ("Cannot apply unknown utility class") in Next.js 15 (Pages Router) Build (Amritanshu SINGH) — [79577853](https://stackoverflow.com/a/79577853)
- v4 [79582104](https://stackoverflow.com/q/79582104) Usage of Tailwind 4 @apply directive in NextJS React .module.css (Zoltan Hernyak) — [79582610](https://stackoverflow.com/a/79582610)
- – [79679236](https://stackoverflow.com/q/79679236) Use Vite aliases with TailwindCSS @reference directive (Cereal Killer) — [79679616](https://stackoverflow.com/a/79679616), [79687963](https://stackoverflow.com/a/79687963)
- – [79718812](https://stackoverflow.com/q/79718812) Tailwind Error Cannot apply unknown utility class \`...\` (Abbas Al-turkmani) — [79718826](https://stackoverflow.com/a/79718826)
- v4 [79725830](https://stackoverflow.com/q/79725830) Getting "Cannot apply unknown utility class" in the main CSS file when trying to use standard, not custom utilities (rozsazoltan) — [79725831](https://stackoverflow.com/a/79725831)
- v4 [79743663](https://stackoverflow.com/q/79743663) How to use @apply in Tailwind v4? (van\_folmert) — [79743713](https://stackoverflow.com/a/79743713)
- v4 [79766769](https://stackoverflow.com/q/79766769) \`@apply\` is not working and does not validate actual TailwindCSS v4 class/utility names in an Angular (with Sass) project (Karim Garali) — [79767026](https://stackoverflow.com/a/79767026)

### Custom classes, variants and nesting

- – [65112052](https://stackoverflow.com/q/65112052) I want to make my custom tailwind classes use media prefixes (jesper) — [79512986](https://stackoverflow.com/a/79512986)
- v3 [71439192](https://stackoverflow.com/q/71439192) How to make Tailwind @layer components responsive? (Gabriel) — [79836904](https://stackoverflow.com/a/79836904)
- – [71588274](https://stackoverflow.com/q/71588274) Trying to apply hover: to a Tailwind CSS custom-class I made, but it doesn't seems to work (ASG4) — [79545919](https://stackoverflow.com/a/79545919)
- v3 [71592228](https://stackoverflow.com/q/71592228) How can I convert CSS rules into Tailwind classes? (user15444752) — [79275404](https://stackoverflow.com/a/79275404)
- v3 [75537382](https://stackoverflow.com/q/75537382) Custom CSS class with Tailwind variants (cross19xx) — [79838966](https://stackoverflow.com/a/79838966)
- v4 [79383758](https://stackoverflow.com/q/79383758) How to set Tailwind CSS v4 global class? (miyen) — [79383770](https://stackoverflow.com/a/79383770)
- v4 [79754090](https://stackoverflow.com/q/79754090) How to use nested CSS classes in Tailwind CSS v4.1 with CLI compiler (no tailwind.config.js support) (DevWebTk) — [79754176](https://stackoverflow.com/a/79754176)

### Functional utilities, multiple inputs and custom properties

- – [68784973](https://stackoverflow.com/q/68784973) How to implement background-position-x and background-position-y utilities? (Chris) — [79685819](https://stackoverflow.com/a/79685819)
- v3 [79292336](https://stackoverflow.com/q/79292336) How to declare your own classes similar to \`bg-colorname\` as a \`custom-\*\` utility, which can accept nested colors from the Tailwind color palette (AnJ) — [79771971](https://stackoverflow.com/a/79771971)
- – [79402980](https://stackoverflow.com/q/79402980) Separate color and background-color custom utility in Tailwind v4 (David) — [79403230](https://stackoverflow.com/a/79403230)
- v4 [79463817](https://stackoverflow.com/q/79463817) TailwindCSS \`@utility\` that takes several arbitrary values (David Deprost) — [79464174](https://stackoverflow.com/a/79464174)
- – [79635951](https://stackoverflow.com/q/79635951) How can overflow-clip-margin be implemented as a utility? (rozsazoltan) — [79635952](https://stackoverflow.com/a/79635952)
- v4 [79656981](https://stackoverflow.com/q/79656981) Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening (rozsazoltan) — [79656982](https://stackoverflow.com/a/79656982)
- v4 [79691172](https://stackoverflow.com/q/79691172) How can I use the -webkit-text-stroke setting similarly to the stroke-\* utility? (rozsazoltan) — [79691173](https://stackoverflow.com/a/79691173)
- v4 [79704579](https://stackoverflow.com/q/79704579) --border-style-\* namespace doesn't work like the --border-width-\* namespace; custom border-style values cannot be declared by @theme (rozsazoltan) — [79704580](https://stackoverflow.com/a/79704580)
- v4 [79760273](https://stackoverflow.com/q/79760273) Tailwind functional utilities (melissa chow) — [79760469](https://stackoverflow.com/a/79760469)
- – [79938380](https://stackoverflow.com/q/79938380) Making base color utility class in Tailwind (Jurakin) — [79938383](https://stackoverflow.com/a/79938383)

### Plugin arguments, palettes and module compatibility

- – [64677873](https://stackoverflow.com/q/64677873) how to create a tailwindcss plugin for background with gradient? (Pranta) — [79837167](https://stackoverflow.com/a/79837167)
- v4 [79396301](https://stackoverflow.com/q/79396301) How can I pass parameters to a TailwindCSS plugin in a CSS-first configuration? (rozsazoltan) — [79396352](https://stackoverflow.com/a/79396352)
- v4 [79496413](https://stackoverflow.com/q/79496413) "flattenColorPalette is not a function" error (Skyami) — [79496551](https://stackoverflow.com/a/79496551)
- v4 [79616167](https://stackoverflow.com/q/79616167) Why tailwind-scrollbar plugin doesn't work? (andre) — [79616349](https://stackoverflow.com/a/79616349)

## [Cascade and Preflight](cascade.md)

### Specificity, class order, responsive conflicts and merging

- – [25105736](https://stackoverflow.com/q/25105736) What is the order of precedence for CSS? (Stephen) — [79777221](https://stackoverflow.com/a/79777221)
- – [68527235](https://stackoverflow.com/q/68527235) Add both !important & selector strategy for tailwind configuration (jithu reddy) — [79641745](https://stackoverflow.com/a/79641745)
- – [71884737](https://stackoverflow.com/q/71884737) Why is the first class more important than the latter? (akoneko47) — [79418220](https://stackoverflow.com/a/79418220)
- – [75664539](https://stackoverflow.com/q/75664539) Tailwind CSS, class precedence is not respected (Michael Seltenreich) — [79641701](https://stackoverflow.com/a/79641701), [79725940](https://stackoverflow.com/a/79725940)
- – [79430795](https://stackoverflow.com/q/79430795) Tailwind breakpoints overwritten when used inside specific component (leosole) — [79430878](https://stackoverflow.com/a/79430878)
- v3 [79439042](https://stackoverflow.com/q/79439042) TailwindCSS md:relative Not Overriding absolute at md Breakpoint or any other styles (Emily) — [79439224](https://stackoverflow.com/a/79439224)
- – [79473580](https://stackoverflow.com/q/79473580) Why tailwindcss is not working properly in nextJs? (Gunaraj Khatri) — [79473643](https://stackoverflow.com/a/79473643)
- v4 [79497454](https://stackoverflow.com/q/79497454) Utility specificity changes in v4 (marko kraljevic) — [79497819](https://stackoverflow.com/a/79497819)
- v4 [79560404](https://stackoverflow.com/q/79560404) TailwindCSS v4 responsive and custom CSS not applied (827 men) — [79560415](https://stackoverflow.com/a/79560415)
- – [79604241](https://stackoverflow.com/q/79604241) Why doesn't dynamic Tailwind class override static class in my element? (Gurpreet Singh) — [79605308](https://stackoverflow.com/a/79605308)
- v4 [79621278](https://stackoverflow.com/q/79621278) Next.js + Tailwind CSS: Conflict between breakpoints and custom CSS classes (SKY) — [79621312](https://stackoverflow.com/a/79621312)
- v4 [79666425](https://stackoverflow.com/q/79666425) twMerge creating conflict between custom size/width and color classes (TBH.) — [79666459](https://stackoverflow.com/a/79666459)
- – [79700136](https://stackoverflow.com/q/79700136) Why doesn't the last added class override the previous property? (rozsazoltan) — [79700137](https://stackoverflow.com/a/79700137)
- – [79757491](https://stackoverflow.com/q/79757491) nuxtjs button component has several size style with tailwindcss. cannot use different size in one place. all are getting the lagest button size (Gayashan) — [79757550](https://stackoverflow.com/a/79757550)
- – [79786305](https://stackoverflow.com/q/79786305) Padding is not applied, as well as hidden class in tailwind css (Dmytro Drapei) — [79786326](https://stackoverflow.com/a/79786326)
- – [79827326](https://stackoverflow.com/q/79827326) How is the specificity determined when both utility class and layer components (of Tailwind CSS) is applied on same element (Sree Nath) — [79827474](https://stackoverflow.com/a/79827474)
- – [79873826](https://stackoverflow.com/q/79873826) Tailwind CSS variant class not overriding base styles in React component (Gabriele Troviso) — [79873857](https://stackoverflow.com/a/79873857)

### Reset effects, base styles, lists and pointer defaults

- – [74429397](https://stackoverflow.com/q/74429397) What is the purpose of the Tailwind @layer directive? (Velidan) — [79558193](https://stackoverflow.com/a/79558193)
- – [79430356](https://stackoverflow.com/q/79430356) How to reset specific container child tags from TailwindCSS styles (Md Mahmud Hasan) — [79430661](https://stackoverflow.com/a/79430661), [79430689](https://stackoverflow.com/a/79430689)
- v4 [79441698](https://stackoverflow.com/q/79441698) From v4 the reset style cannot be overridden by TailwindCSS classes (rozsazoltan) — [79441699](https://stackoverflow.com/a/79441699), [79739699](https://stackoverflow.com/a/79739699)
- v4 [79580715](https://stackoverflow.com/q/79580715) The default classic styling of HTML elements is lost when I import TailwindCSS into my project (Ganesh Wadule) — [79580739](https://stackoverflow.com/a/79580739)
- – [79629110](https://stackoverflow.com/q/79629110) Livewire Flux and Tailwind list items (Hardist) — [79629119](https://stackoverflow.com/a/79629119)
- – [79742840](https://stackoverflow.com/q/79742840) Cursor design change not working in divs or buttons (Yush Shrestha) — [79743165](https://stackoverflow.com/a/79743165)
- – [79776628](https://stackoverflow.com/q/79776628) Tailwind CSS not applying cursor-pointer automatically to \<a\> and \<button\> in React + Vite (Pawan Saini) — [79776675](https://stackoverflow.com/a/79776675)

### Library isolation, third-party layers and duplicate CSS

- – [62688037](https://stackoverflow.com/q/62688037) Can use both Tailwind CSS and Bootstrap at the same time? (East2wood) — [79561845](https://stackoverflow.com/a/79561845)
- v3 [76335483](https://stackoverflow.com/q/76335483) How to prevent TailwindCSS plugins from overriding third-party component styles (B R) — [79836789](https://stackoverflow.com/a/79836789)
- – [76730337](https://stackoverflow.com/q/76730337) Is there a way to Tailwind styles from spilling over into other applications? (Isolating tailwind styles to component library) (Kassim) — [79996307](https://stackoverflow.com/a/79996307)
- v4 [79520016](https://stackoverflow.com/q/79520016) How to Prevent Tailwind CSS Styles from Overriding Host Page Styles and Vice Versa in a Vite + React Widget? (YOUNESS HASSOUNE) — [79520459](https://stackoverflow.com/a/79520459)
- – [79576271](https://stackoverflow.com/q/79576271) Scoped tailwind in NextJs page routes does not apply to media query (fmsthird) — [79576447](https://stackoverflow.com/a/79576447)
- v4 [79576371](https://stackoverflow.com/q/79576371) Is there a way to run Tailwind and DaisyUI in React-based chrome extension's content scripts? (Monkey) — [79576581](https://stackoverflow.com/a/79576581)
- – [79673993](https://stackoverflow.com/q/79673993) chakra-ui overwrites TailwindCSS utilities/classes (ok i) — [79674300](https://stackoverflow.com/a/79674300)
- v4 [79714575](https://stackoverflow.com/q/79714575) How can I insert a custom layer between TailwindCSS's default base, components and utilities layers? (rozsazoltan) — [79714576](https://stackoverflow.com/a/79714576)
- v4 [79748119](https://stackoverflow.com/q/79748119) Tailwind layer classes added twice (van\_folmert) — [79748371](https://stackoverflow.com/a/79748371)
- v4 [79758662](https://stackoverflow.com/q/79758662) TailwindCSS v4 utilities are too weak to override the styling of Ant Design v5 components (rozsazoltan) — [79758663](https://stackoverflow.com/a/79758663)
- v4 [79807090](https://stackoverflow.com/q/79807090) Radix UI's global CSS cannot be overridden with TailwindCSS utilities - only with !important (PerfDev.) — [79807110](https://stackoverflow.com/a/79807110), [79807102](https://stackoverflow.com/a/79807102)
- – [79922008](https://stackoverflow.com/q/79922008) How can I use Material UI 7 with Tailwind CSS 4? (Karol) — [79996759](https://stackoverflow.com/a/79996759)

## [Variants and queries](variants.md)

### Selectors, negation, pseudo-elements, attributes and privacy

- – [56755439](https://stackoverflow.com/q/56755439) Modifying hover in TailwindCSS (Kelvin Zhao) — [79487126](https://stackoverflow.com/a/79487126)
- – [61455473](https://stackoverflow.com/q/61455473) How to use :not() in tailwind.css (Reza Majidi) — [79842761](https://stackoverflow.com/a/79842761)
- – [65953801](https://stackoverflow.com/q/65953801) How to implement the last-child using Tailwind? (Diego Oriani) — [79397946](https://stackoverflow.com/a/79397946)
- – [67119992](https://stackoverflow.com/q/67119992) How to access all the direct children of a div in Tailwind CSS? (Manoj Singh) — [79578850](https://stackoverflow.com/a/79578850), [79426418](https://stackoverflow.com/a/79426418)
- – [73571264](https://stackoverflow.com/q/73571264) How to make content: '' (empty) or remove ::before selector in Tailwind? (Areg Nikoghosyan) — [79398038](https://stackoverflow.com/a/79398038)
- – [74350677](https://stackoverflow.com/q/74350677) hover OR focus in Tailwind CSS (Ed.an) — [79530404](https://stackoverflow.com/a/79530404)
- – [76071657](https://stackoverflow.com/q/76071657) Skip first few items in ul (Boq7) — [76071761](https://stackoverflow.com/a/76071761)
- – [76363799](https://stackoverflow.com/q/76363799) Can I apply multiple classes to children at once in TailwindCSS (ok i) — [79426610](https://stackoverflow.com/a/79426610)
- – [79268378](https://stackoverflow.com/q/79268378) Attribute Content property doesn't work properly in Tailwind (Mostafa Hosseini) — [79274540](https://stackoverflow.com/a/79274540)
- – [79310629](https://stackoverflow.com/q/79310629) Recreating CSS "not" using Tailwind (Joshua Bunzel) — [79530426](https://stackoverflow.com/a/79530426)
- – [79410690](https://stackoverflow.com/q/79410690) Using :has selector with Tailwind adds empty :has() at the end (Chrillewoodz) — [79410728](https://stackoverflow.com/a/79410728)
- – [79620021](https://stackoverflow.com/q/79620021) How to select div children from parent and add border bottom using tailwind (robskrob) — [79620076](https://stackoverflow.com/a/79620076)
- – [79638572](https://stackoverflow.com/q/79638572) Tailwind CSS visited variant not applied on external links (Walter81) — [79638610](https://stackoverflow.com/a/79638610)
- v4 [79758948](https://stackoverflow.com/q/79758948) How to apply different nth-child styles in Tailwind CSS v4.1 at different breakpoints? (DevWebTk) — [79759038](https://stackoverflow.com/a/79759038)

### Group, peer, child interactions and touch hover

- – [65784357](https://stackoverflow.com/q/65784357) TailwindCSS - Change Label When Radio Button Checked (wongx) — [79544880](https://stackoverflow.com/a/79544880)
- – [65946335](https://stackoverflow.com/q/65946335) How to make parent div activate styling of child div for hover and active (Jakub) — [79544828](https://stackoverflow.com/a/79544828)
- – [75453210](https://stackoverflow.com/q/75453210) How to use peer pseudo-class to detect existence of peers? (wongx) — [79552857](https://stackoverflow.com/a/79552857), [79554783](https://stackoverflow.com/a/79554783)
- – [78963471](https://stackoverflow.com/q/78963471) Tailwind Peer class not working while using Vue components (8SIXSector) — [78965168](https://stackoverflow.com/a/78965168)
- v4 [79480164](https://stackoverflow.com/q/79480164) Hover state not working in my React app with TailwindCSS v4 (Abdu Seid) — [79480710](https://stackoverflow.com/a/79480710)
- v4 [79502764](https://stackoverflow.com/q/79502764) TailwindCSS v4 hover cannot be applied to child elements (卢佳楠) — [79507199](https://stackoverflow.com/a/79507199)
- – [79623249](https://stackoverflow.com/q/79623249) How can the peer class be used not only on sibling elements but also within nested child elements? (Rafael Fontana) — [79623278](https://stackoverflow.com/a/79623278)
- v4 [79725062](https://stackoverflow.com/q/79725062) How to can declare custom group-open variant for hamburger menu? (F Adam) — [79725185](https://stackoverflow.com/a/79725185)

### Viewport ranges, custom media, print and desktop-first

- – [61915143](https://stackoverflow.com/q/61915143) How can I apply a media query to height and width using Tailwind? (user11828577) — [79881388](https://stackoverflow.com/a/79881388)
- – [70504044](https://stackoverflow.com/q/70504044) How to extend breakpoints (screens) with new? (Rasel Ahmed Chowdhury) — [79519807](https://stackoverflow.com/a/79519807)
- v3 [71591077](https://stackoverflow.com/q/71591077) How to make page adaptive in tailwind? (user18206178) — [79868674](https://stackoverflow.com/a/79868674)
- v3 [72508525](https://stackoverflow.com/q/72508525) Target single breakpoint only (Noitidart) — [79797857](https://stackoverflow.com/a/79797857)
- – [75705683](https://stackoverflow.com/q/75705683) Defining breakpoints for a desktop-first approach using maximum values instead of minimum values (Lawrence Le) — [79519783](https://stackoverflow.com/a/79519783)
- – [76934418](https://stackoverflow.com/q/76934418) Tailwind Using bigger percentage of width on smaller screen doesn't work (Hakan-san) — [76934525](https://stackoverflow.com/a/76934525)
- – [77014657](https://stackoverflow.com/q/77014657) TailwindCSS @screen how to use (Luke) — [79431283](https://stackoverflow.com/a/79431283)
- – [78361909](https://stackoverflow.com/q/78361909) Responsiveness with tailwind and resolution (taha maatof) — [78361973](https://stackoverflow.com/a/78361973)
- – [78636061](https://stackoverflow.com/q/78636061) tailwind using in-between classes (Sanath) — [78636580](https://stackoverflow.com/a/78636580), [79710493](https://stackoverflow.com/a/79710493)
- – [78935921](https://stackoverflow.com/q/78935921) In printed view does not apply responsive styles (Farhan Ali) — [79773446](https://stackoverflow.com/a/79773446)
- – [79064518](https://stackoverflow.com/q/79064518) How to make responsive percentage div with fluid-tailwind (naticap) — [79774633](https://stackoverflow.com/a/79774633)
- – [79274439](https://stackoverflow.com/q/79274439) How to change the value of text in \<p\> tag when page resized (Mostafa Hosseini) — [79274464](https://stackoverflow.com/a/79274464)
- – [79403131](https://stackoverflow.com/q/79403131) Tailwind media queries don't work properly on Safari (DeBoer753) — [79403495](https://stackoverflow.com/a/79403495)
- v4 [79431803](https://stackoverflow.com/q/79431803) How can I convert \`print:\` and \`screen:\` variants to the new \`@theme\` style? (Ian Vink) — [79432129](https://stackoverflow.com/a/79432129)
- v4 [79535165](https://stackoverflow.com/q/79535165) tailwind v4 custom breakpoint was not successfully applied (evelgaden violet) — [79535531](https://stackoverflow.com/a/79535531)
- v4 [79596481](https://stackoverflow.com/q/79596481) Error with TailwindCSS Utility Class sm:text-\[54px\] in Next.js Project (Younis Yousaf) — [79596495](https://stackoverflow.com/a/79596495)
- v4 [79599447](https://stackoverflow.com/q/79599447) How to add and use custom breakpoint TailwindCSS v4 (Jeene Simon) — [79605889](https://stackoverflow.com/a/79605889)
- v4 [79607461](https://stackoverflow.com/q/79607461) How to make TailwindCSS v4 desktop-first breakpoints (Shape) — [79607480](https://stackoverflow.com/a/79607480)
- v4 [79632017](https://stackoverflow.com/q/79632017) Porting complex custom breakpoint from tailwind.config.js to tailwind.css (MassivePenguin) — [79632078](https://stackoverflow.com/a/79632078)
- – [79644587](https://stackoverflow.com/q/79644587) How to change the breakpoint at which changelist table becomes stacked? (Арслан Ниязгулов) — [79644980](https://stackoverflow.com/a/79644980)
- v4 [79808136](https://stackoverflow.com/q/79808136) How to define custom Tailwind variants for media breakpoints? (Paul Razvan Berg) — [79808150](https://stackoverflow.com/a/79808150)
- v4 [79835820](https://stackoverflow.com/q/79835820) Blazor Tailwind 4 Integration - max-width based media breakpoints (Yan D) — [79835867](https://stackoverflow.com/a/79835867)

### Container width vs container queries

- v3 [79552042](https://stackoverflow.com/q/79552042) Tailwind padding settings for container (ZloiGoroh) — [79552161](https://stackoverflow.com/a/79552161)
- v4 [79621465](https://stackoverflow.com/q/79621465) How to use new \`@container\` in TailwindCSS v4 instead of \`theme.container\` JS-based property? (Бекжан Рыспеков) — [79621493](https://stackoverflow.com/a/79621493)
- v4 [79638320](https://stackoverflow.com/q/79638320) How to overwrite container width in TailwindCSS v4? (fajriyan) — [79638328](https://stackoverflow.com/a/79638328)
- v4 [79650000](https://stackoverflow.com/q/79650000) Custom responsive container in Tailwind CSS 4.x (Denis Kulagin) — [79650025](https://stackoverflow.com/a/79650025)
- v4 [79716438](https://stackoverflow.com/q/79716438) Container Queries not working with Tailwind v4 and Next.js 15 (Bexy-Lyn) — [79716448](https://stackoverflow.com/a/79716448)
- v4 [79731898](https://stackoverflow.com/q/79731898) Why not working {min-,max-,}w-screen-{breakpoint} following the pattern of {min-,max-,}w-{container\_breakpoint} (rozsazoltan) — [79731899](https://stackoverflow.com/a/79731899)
- v4 [79763562](https://stackoverflow.com/q/79763562) Tailwind @container query behavior (Damian) — [79763587](https://stackoverflow.com/a/79763587)

## [Theme switching](dark-mode.md)

### Manual activation, system preference, disabled or forced modes

- – [77057544](https://stackoverflow.com/q/77057544) How to force light mode for certain elements? (mbaytas) — [79553440](https://stackoverflow.com/a/79553440)
- – [77742654](https://stackoverflow.com/q/77742654) TailwindCSS: How to do a light mode only modification? (J. Hesters) — [79434267](https://stackoverflow.com/a/79434267)
- v4 [79422685](https://stackoverflow.com/q/79422685) How can I implement the darkmode in my project? (Abdul Rehman) — [79422789](https://stackoverflow.com/a/79422789)
- – [79423910](https://stackoverflow.com/q/79423910) TailwindCSS dark mode can't change \<html\> or add class="dark" tag on production (Edvard Åkerberg) — [79423955](https://stackoverflow.com/a/79423955)
- v4 [79478252](https://stackoverflow.com/q/79478252) How to disable dark mode in TailwindCSS 4 (Carmen) — [79478827](https://stackoverflow.com/a/79478827)
- v4 [79487101](https://stackoverflow.com/q/79487101) TailwindCSS v4 dark theme by class not working without dark tag (pierre.b) — [79487340](https://stackoverflow.com/a/79487340)
- v4 [79526810](https://stackoverflow.com/q/79526810) How can implement darkmode in TailwindCSS v4 using Vite in React project? (Eslam Gomaa) — [79527127](https://stackoverflow.com/a/79527127)
- v4 [79539821](https://stackoverflow.com/q/79539821) How activate darkMode with TailwindCSS in Laravel 12 (Bastard\_Ape) — [79539963](https://stackoverflow.com/a/79539963)
- v4 [79633687](https://stackoverflow.com/q/79633687) Tailwind dark mode not working even after configuring — dark: classes are always active / take preference (Vin) — [79633702](https://stackoverflow.com/a/79633702)
- v4 [79671276](https://stackoverflow.com/q/79671276) React tailwindcss and catalyst dark mode toggle not changing (Iulian Glăvan) — [79672010](https://stackoverflow.com/a/79672010)
- v4 [79830580](https://stackoverflow.com/q/79830580) Manual dark mode toggle, but by default it should follow the system scheme (rozsazoltan) — [79830581](https://stackoverflow.com/a/79830581)

### Brand tokens, nested scopes and alternate themes

- v3 [74319907](https://stackoverflow.com/q/74319907) Extending Tailwind "modes" alongside dark mode (Ross) — [79798616](https://stackoverflow.com/a/79798616)
- v4 [79386725](https://stackoverflow.com/q/79386725) How \`@variant dark\` can be combined with \`@theme\` in a CSS-first configuration to override dark mode colors (Jaime02) — [79386856](https://stackoverflow.com/a/79386856)
- v4 [79499818](https://stackoverflow.com/q/79499818) How to use custom color themes in TailwindCSS v4 (卢佳楠) — [79499827](https://stackoverflow.com/a/79499827), [79740843](https://stackoverflow.com/a/79740843), [79741037](https://stackoverflow.com/a/79741037)
- v4 [79540647](https://stackoverflow.com/q/79540647) How to define custom colors and use them in dark, light mode without using :dark? (Mourya Pranay) — [79540750](https://stackoverflow.com/a/79540750)
- v4 [79620901](https://stackoverflow.com/q/79620901) Dynamic custom color themes (Ifedi Okonkwo) — [79620985](https://stackoverflow.com/a/79620985)
- v4 [79739829](https://stackoverflow.com/q/79739829) How can I safely introduce the use of \`light-dark()\` without increasing the minimum browser version requirement? (rozsazoltan) — [79739830](https://stackoverflow.com/a/79739830)
- v4 [79744183](https://stackoverflow.com/q/79744183) Applying a CSS selector to detect the last theme declaration - disable dark theme in specified element (rozsazoltan) — [79744184](https://stackoverflow.com/a/79744184)
- v4 [80008879](https://stackoverflow.com/q/80008879) How to combine dynamic color themes with dark mode in Tailwind CSS v4 using CSS variables? (rozsazoltan) — [80008880](https://stackoverflow.com/a/80008880)

### First paint and color transitions

- v4 [79757270](https://stackoverflow.com/q/79757270) How to enable globally smooth color transition for dark mode toggle in Tailwind CSS v4.1? (DevWebTk) — [79757414](https://stackoverflow.com/a/79757414)
- v4 [79768530](https://stackoverflow.com/q/79768530) Dark/light mode transition causes custom text colors to flicker after transition ends (Leo204\_LKY) — [79768550](https://stackoverflow.com/a/79768550)
- – [79832150](https://stackoverflow.com/q/79832150) Light Mode Flash (in dark mode) On Reload Page (Samuel Franklin) — [79832376](https://stackoverflow.com/a/79832376)

## [Integration recipes](frameworks.md)

### Sass, Angular CLI, Ionic, Docker and preprocessing

- v3 [62449707](https://stackoverflow.com/q/62449707) Compile Tailwind CSS with imported custom SCSS components (ntt) — [79545135](https://stackoverflow.com/a/79545135)
- – [70419488](https://stackoverflow.com/q/70419488) Tailwindcss with SCSS (Blablabla) — [79418172](https://stackoverflow.com/a/79418172)
- v3 [76233402](https://stackoverflow.com/q/76233402) How to use SCSS with Tailwind CSS? (Kausar) — [79413082](https://stackoverflow.com/a/79413082)
- v4 [79412989](https://stackoverflow.com/q/79412989) How to configure TailwindCSS 4 to work with an Angular 19 app that uses Sass (arm) — [79413059](https://stackoverflow.com/a/79413059)
- v4 [79426391](https://stackoverflow.com/q/79426391) Cannot build docker image (Angular 19) and Tailwind 4 (Nhut Truong) — [79426749](https://stackoverflow.com/a/79426749)
- v4 [79498644](https://stackoverflow.com/q/79498644) TailwindCSS V4 in Angular 19 - Changes in CSS Not Reflecting Without Restarting ng serve (Anderson Rueda) — [79498673](https://stackoverflow.com/a/79498673)
- v4 [79551269](https://stackoverflow.com/q/79551269) TailwindCSS v4 with Sass not working in Webpack (Kevin Garcia) — [79551473](https://stackoverflow.com/a/79551473)
- v4 [79632905](https://stackoverflow.com/q/79632905) Does Tailwindcss v4.1 support Angular v15? (Saiteja Peddi) — [79633319](https://stackoverflow.com/a/79633319)
- v4 [79638676](https://stackoverflow.com/q/79638676) Tailwind CSS v4 with Sass: Changes to SCSS Not Reflected Automatically (tnina) — [79638792](https://stackoverflow.com/a/79638792)
- v4 [79753222](https://stackoverflow.com/q/79753222) \`@import "tailwindcss";\` does not work when used in a file with an \`.scss\` extension (Michele Bianchi) — [79753232](https://stackoverflow.com/a/79753232)
- v4 [79761692](https://stackoverflow.com/q/79761692) Angular not detecting \`@use "tailwindcss";\` and other changes in \`.scss\` files (Bruno Miguel) — [79761697](https://stackoverflow.com/a/79761697)
- v4 [79863279](https://stackoverflow.com/q/79863279) How to install the latest Tailwind (v4) in an Ionic/Angular project (Just Shadow) — [79863295](https://stackoverflow.com/a/79863295)

### React, CRA, Next.js layouts, missing styles and deployment

- v4 [79456787](https://stackoverflow.com/q/79456787) Tailwindcss v4 not working when deployed with vercel (user74934) — [79456839](https://stackoverflow.com/a/79456839)
- v4 [79459116](https://stackoverflow.com/q/79459116) Error in Tailwind CSS Implementation inside React App (Sayuj Raghavan) — [79459269](https://stackoverflow.com/a/79459269)
- v4 [79486381](https://stackoverflow.com/q/79486381) Tailwind css isnt working in my react i.e it isnt being detected in my css files (pranav s devang) — [79486597](https://stackoverflow.com/a/79486597)
- v4 [79500268](https://stackoverflow.com/q/79500268) How to use create React app with TailwindCSS v4 (Mafitsi) — [79500392](https://stackoverflow.com/a/79500392)
- v4 [79504633](https://stackoverflow.com/q/79504633) Vercel problem when deploying my Next.js project to Vercel (Agustin Tamagnone) — [79504730](https://stackoverflow.com/a/79504730)
- v4 [79505523](https://stackoverflow.com/q/79505523) NextJS not applying tailwind 4.0 (sahatwatz) — [79505706](https://stackoverflow.com/a/79505706)
- v3 [79507533](https://stackoverflow.com/q/79507533) React UI doesn't render with Tailwind v3? (Lewis) — [79507539](https://stackoverflow.com/a/79507539)
- v4 [79612105](https://stackoverflow.com/q/79612105) TailwindCSS is not rendering in Next JS (Hirdesh prajapati) — [79612499](https://stackoverflow.com/a/79612499)
- v4 [79625404](https://stackoverflow.com/q/79625404) I'm facing a Tailwind CSS issue after deploying on Render (shirin es) — [79625482](https://stackoverflow.com/a/79625482)
- – [79629929](https://stackoverflow.com/q/79629929) How can I a set different background colors for routes (without layout groups)? (eivindml) — [79630108](https://stackoverflow.com/a/79630108)
- v4 [79714517](https://stackoverflow.com/q/79714517) Tailwind doesnt apply on my Next JS 15 app (Gritcu Bogdan) — [79714911](https://stackoverflow.com/a/79714911)

### Vue, Svelte, Astro and Nuxt builds

- v4 [79527758](https://stackoverflow.com/q/79527758) Astro configuration with vite on the env (Daniel) — [79531559](https://stackoverflow.com/a/79531559)
- v4 [79584982](https://stackoverflow.com/q/79584982) How to correctly configure tailwindcss with nuxt3 and apply styles to content? (thiebo) — [79592848](https://stackoverflow.com/a/79592848)
- – [79623782](https://stackoverflow.com/q/79623782) Deploy not showing Tailwind classes in Nuxt3 (Lorenzo Tripodi) — [79623806](https://stackoverflow.com/a/79623806)
- v4 [79744605](https://stackoverflow.com/q/79744605) TailwindCSS v4 styles not showing after Vite/Astro build on Vercel deploy (cr33d) — [79744606](https://stackoverflow.com/a/79744606)
- – [79864893](https://stackoverflow.com/q/79864893) Tailwind classes not applied to Svelte components (Ni3dzwi3dz) — [79864895](https://stackoverflow.com/a/79864895)

### Rails, Laravel, Symfony, Spring, ASP.NET and Shopify

- v3 [71263469](https://stackoverflow.com/q/71263469) TailwindCSS build is not working for Shopify theme (Pratik Patel) — [79868728](https://stackoverflow.com/a/79868728)
- v4 [79405263](https://stackoverflow.com/q/79405263) TailwindCSS v4 Build Causes No Styles to Display in Symfony (using Importmap) (GeppettoG) — [79405391](https://stackoverflow.com/a/79405391)
- v4 [79405760](https://stackoverflow.com/q/79405760) Unable to install Tailwind on Rails 8 App (Nikolay Lipovtsev) — [79406205](https://stackoverflow.com/a/79406205)
- v4 [79454279](https://stackoverflow.com/q/79454279) How to use TailwindCSS v4 with spring boot and Java template Engine (San Jaisy) — [79513779](https://stackoverflow.com/a/79513779)
- v4 [79493934](https://stackoverflow.com/q/79493934) Laravel pagination not displayed or not working (Zebra) — [79494071](https://stackoverflow.com/a/79494071)
- v4 [79523905](https://stackoverflow.com/q/79523905) How to configure Tailwind CSS v4 in an ASP.NET Core MVC project? (Furqan) — [79531601](https://stackoverflow.com/a/79531601)
- – [79586616](https://stackoverflow.com/q/79586616) Pagination UI is broken (ramedju) — [79592556](https://stackoverflow.com/a/79592556)
- v4 [79627226](https://stackoverflow.com/q/79627226) Laravel Livewire Starter Kit - Tailwind broken out of the box? (Chris) — [79627364](https://stackoverflow.com/a/79627364)
- v4 [79683192](https://stackoverflow.com/q/79683192) Where do I add styles when working with Tailwind 4 and Rails 8 (EastsideDev) — [79683232](https://stackoverflow.com/a/79683232)

### Bun, Electron, Stencil, browser-based dev and print

- – [79485977](https://stackoverflow.com/q/79485977) Puppeteer not injecting pageNumbers and totalPages using TailwindCSS (Mamabologtub) — [79486074](https://stackoverflow.com/a/79486074)
- v4 [79562593](https://stackoverflow.com/q/79562593) Electron-vite + React + Tailwindcss v4 (BigBoss9324) — [79562636](https://stackoverflow.com/a/79562636)
- – [79585896](https://stackoverflow.com/q/79585896) Tailwind CSS and PostCSS not compiling in React + Vite + Typescript Stackblitz web application (user29880840) — [79782827](https://stackoverflow.com/a/79782827)
- v4 [79814548](https://stackoverflow.com/q/79814548) Using TailwindCSS v4 in Bun SSR - how can I integrate it? (Gabriel Rubio) — [79814674](https://stackoverflow.com/a/79814674)
- v4 [79877279](https://stackoverflow.com/q/79877279) How to install and use TailwindCSS into StencilJS via PostCSS (rozsazoltan) — [79877348](https://stackoverflow.com/a/79877348), [79877280](https://stackoverflow.com/a/79877280)
- v4 [79877325](https://stackoverflow.com/q/79877325) StencilJS cannot find a valid PostCSS plugin (rozsazoltan) — [79877326](https://stackoverflow.com/a/79877326)
- v4 [79877330](https://stackoverflow.com/q/79877330) StencilJS is not capable of importing CSS files from dependencies via PostCSS (rozsazoltan) — [79877331](https://stackoverflow.com/a/79877331)

## [Component ecosystem](ecosystem.md)

### Storybook, preview CSS and shared design systems

- v4 [79487904](https://stackoverflow.com/q/79487904) Tailwind v4 @theme styles not showing up in storybook stylesheet (Jadam) — [79488554](https://stackoverflow.com/a/79488554)
- v3 [79491143](https://stackoverflow.com/q/79491143) Tailwind classes not compiled for storybook in NX, module federation, react setup (Claus Marín Kaiser) — [79492305](https://stackoverflow.com/a/79492305)
- v4 [79503520](https://stackoverflow.com/q/79503520) Storybook installation guide is only available for TailwindCSS v3, how can I install it with TailwindCSS v4? (rozsazoltan) — [79503521](https://stackoverflow.com/a/79503521)
- – [79591709](https://stackoverflow.com/q/79591709) Tailwind@4 can no able in Storybook@8 (shan zi) — [79592511](https://stackoverflow.com/a/79592511)
- – [79736448](https://stackoverflow.com/q/79736448) Tailwind CSS not applying in Turborepo monorepo with shared tailwind-config package and UI component library and storybook (Alu) — [79736453](https://stackoverflow.com/a/79736453)
- – [79878284](https://stackoverflow.com/q/79878284) TailwindCSS styles are not being applied in Storybook within a Turborepo (brainlesslukas) — [79878307](https://stackoverflow.com/a/79878307)

### shadcn/ui, Radix, Aceternity and component state

- v4 [79393879](https://stackoverflow.com/q/79393879) Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite (Jahidul Islam) — [79394025](https://stackoverflow.com/a/79394025)
- – [79423511](https://stackoverflow.com/q/79423511) Integrating shadcn/ui with Tailwind CSS v4 in a Tauri Application Using Vite and React (IvonaK) — [79423546](https://stackoverflow.com/a/79423546)
- v4 [79482198](https://stackoverflow.com/q/79482198) Shadcnui React Form with Zod: The error messages are not displaying correctly (MrADOY) — [79482789](https://stackoverflow.com/a/79482789)
- – [79495565](https://stackoverflow.com/q/79495565) There is no tailwind.config.ts file in tailwind 4.0, how do i configure this theme in Next.js now? (Samiul Islam) — [79495569](https://stackoverflow.com/a/79495569)
- – [79633575](https://stackoverflow.com/q/79633575) How to make image scale to fit its container in TailwindCSS and ShadCN Dialog? (francosang) — [79633581](https://stackoverflow.com/a/79633581)
- – [79637949](https://stackoverflow.com/q/79637949) How do I trigger a Shadcn Tooltip on mobile? (Jasperan) — [79637959](https://stackoverflow.com/a/79637959)
- – [79650383](https://stackoverflow.com/q/79650383) Create React App (CRA): Shadcn framework looks weird (SCH361) — [79650919](https://stackoverflow.com/a/79650919)
- – [79713001](https://stackoverflow.com/q/79713001) Sheet component not displaying when using flex flex-col h-screen in layout (火焰与柠檬) — [79713014](https://stackoverflow.com/a/79713014)

### DaisyUI configuration, themes, overrides and layout

- v4 [79381294](https://stackoverflow.com/q/79381294) Daisy UI and TailwindCSS configuration error (Rinkal) — [79382011](https://stackoverflow.com/a/79382011)
- – [79502791](https://stackoverflow.com/q/79502791) How to change Daisyui's built-in theme with custom colors? (Халиука Б.) — [79507135](https://stackoverflow.com/a/79507135)
- v4 [79515937](https://stackoverflow.com/q/79515937) DaisyUI Custom Theme Not Loading (marcelo.delta) — [79516442](https://stackoverflow.com/a/79516442)
- – [79519717](https://stackoverflow.com/q/79519717) Daisy ui dynamic(come from api) theme color not working (Md Rasel Mahmud) — [79519862](https://stackoverflow.com/a/79519862)
- v4 [79523787](https://stackoverflow.com/q/79523787) DaisyUI themes are not working for Vite + React project (nidhishree rao) — [79523936](https://stackoverflow.com/a/79523936)
- – [79622332](https://stackoverflow.com/q/79622332) DaisyUI and TailwindCSS min-h-0 for collapse component (Tomo Česnik) — [79624562](https://stackoverflow.com/a/79624562)
- v4 [79660236](https://stackoverflow.com/q/79660236) DaisyUI not working in Next.js 14 with Tailwind CSS 4.1.8 - Tailwind config file created manually (FatemehSayad) — [79660241](https://stackoverflow.com/a/79660241)
- – [79708136](https://stackoverflow.com/q/79708136) How to define custom colours in DaisyUI that integrate with themes? (JohnT) — [79708155](https://stackoverflow.com/a/79708155)
- v4 [79731128](https://stackoverflow.com/q/79731128) DaisyUI theme not applying, always shows default theme in Laravel + Vite + TailwindCSS (Muhammad Sameed) — [79731137](https://stackoverflow.com/a/79731137)
- – [79742981](https://stackoverflow.com/q/79742981) Tailwind CSS and DaisyUI UI bug in Production (yoenuts) — [79743184](https://stackoverflow.com/a/79743184)
- v4 [79755177](https://stackoverflow.com/q/79755177) How do you overwrite DaisyUI component's style in a CSS file (hubvill) — [79755359](https://stackoverflow.com/a/79755359)
- v4 [79827922](https://stackoverflow.com/q/79827922) DaisyUI Navbar is generating scrollbar on fullpage site (Alan) — [79827937](https://stackoverflow.com/a/79827937)

### HeroUI, NextUI and slot defaults

- v4 [79473004](https://stackoverflow.com/q/79473004) Adding HeroUI after creating a ReactJS application via Vite (Dreamer64) — [79474867](https://stackoverflow.com/a/79474867)
- v3 [79481073](https://stackoverflow.com/q/79481073) How to customize HeroUI Table header when isHeaderSticky prop applied? (Dreamer64) — [79481946](https://stackoverflow.com/a/79481946)
- – [79519148](https://stackoverflow.com/q/79519148) Missing tailwind.config.js in Latest Tailwind CSS and Next.js Versions - Issues Configuring Hero UI (Hashan) — [79519233](https://stackoverflow.com/a/79519233)
- – [79525271](https://stackoverflow.com/q/79525271) Styling of HeroUI with NextJS is not working (Abhishek kamal) — [79710175](https://stackoverflow.com/a/79710175)
- v4 [79572864](https://stackoverflow.com/q/79572864) How to config Hero UI with TailwindCSS v4 (Gazi) — [79573324](https://stackoverflow.com/a/79573324)
- – [79610518](https://stackoverflow.com/q/79610518) Why won't HeroUI's component load with css using NextJS (Hendrick) — [79610631](https://stackoverflow.com/a/79610631)
- – [79693459](https://stackoverflow.com/q/79693459) How to set border radius globally in Hero UI? (t97) — [79828712](https://stackoverflow.com/a/79828712)
- – [79742523](https://stackoverflow.com/q/79742523) Issue with Loading HeroUI Styles in Electron with Vite, Tailwind CSS v4, and React (InfinityX) — [79742605](https://stackoverflow.com/a/79742605)

### PrimeVue, PrimeNG, third-party widgets and icons

- – [79401413](https://stackoverflow.com/q/79401413) Image is not fully displayed after clicking (D4N13L.) — [79401950](https://stackoverflow.com/a/79401950)
- – [79417120](https://stackoverflow.com/q/79417120) FullCalendar Content Customization (Alula48) — [79417272](https://stackoverflow.com/a/79417272)
- v3 [79484722](https://stackoverflow.com/q/79484722) Error with React-TailwindCSS Datepicker in React 18: Cannot read properties of undefined (D Binara) — [79484785](https://stackoverflow.com/a/79484785)
- v4 [79486912](https://stackoverflow.com/q/79486912) How to make Angular 19+, PrimeNG 19+, and Tailwind 4+ work together? (Santa Monica) — [79488636](https://stackoverflow.com/a/79488636)
- – [79509101](https://stackoverflow.com/q/79509101) PrimeVue Theme Styles (Asking) — [79509140](https://stackoverflow.com/a/79509140)
- v4 [79545902](https://stackoverflow.com/q/79545902) Flyonui (Tailwindcss) collapse-open:rotate-180 not work (mabu95) — [79546077](https://stackoverflow.com/a/79546077)
- – [79596573](https://stackoverflow.com/q/79596573) I want to add custom height to PieLineVerticalBold but nothing seems to work? (Parvez Mussarf) — [79596607](https://stackoverflow.com/a/79596607)
- – [79672785](https://stackoverflow.com/q/79672785) Angular project renders same primeng's timeline card components twice in Angular version 19.2.15 (WastedxBusted) — [79672994](https://stackoverflow.com/a/79672994)
- – [79691201](https://stackoverflow.com/q/79691201) Is it possible to globally change colors in a Flowbite React application (guest381) — [79691207](https://stackoverflow.com/a/79691207)
- v4 [79702260](https://stackoverflow.com/q/79702260) Use of iconify/tailwind4 plugin with vue dynamic class names (Cereal Killer) — [79702284](https://stackoverflow.com/a/79702284)
- – [79707839](https://stackoverflow.com/q/79707839) How to change Tree folder icon in Ant Vue Design with another SVG? (Abolfazl Soheilyfar) — [79707887](https://stackoverflow.com/a/79707887)

### Typography, forms, Nuxt Content and Nuxt UI

- – [79110395](https://stackoverflow.com/q/79110395) Tailwind Prose: How to edit link color styles? (Zack Plauché) — [79566735](https://stackoverflow.com/a/79566735)
- – [79540363](https://stackoverflow.com/q/79540363) Why does my tailwindcss styled select look different to the example HyperUI element? (D.G. Redd) — [79540789](https://stackoverflow.com/a/79540789)
- v4 [79622526](https://stackoverflow.com/q/79622526) Django Crispy Forms with Tailwind CSS 4.0: Unwanted downward caret appears within the form (JEndahl53) — [79626263](https://stackoverflow.com/a/79626263)
- v4 [79626704](https://stackoverflow.com/q/79626704) How to configure @tailwindcss/typography plugin from TailwindCSS v4 (himu73) — [79626930](https://stackoverflow.com/a/79626930)
- – [79695209](https://stackoverflow.com/q/79695209) Tailwind Typography Not Applying prose styles to Nuxt Content v3 (was working in Nuxt content v2) (BATMAN\_2008) — [79695284](https://stackoverflow.com/a/79695284)
- v4 [79716345](https://stackoverflow.com/q/79716345) How to add custom color for theming in Nuxt UI? (DazzRune) — [79716389](https://stackoverflow.com/a/79716389)
- – [79807587](https://stackoverflow.com/q/79807587) Is it possible to customize the speed of the Nuxt UI Marquee component? (m477h145h3rm53n) — [79807600](https://stackoverflow.com/a/79807600)
- – [79899969](https://stackoverflow.com/q/79899969) How to set a custom color for Nuxt UI UChip? (m477h145h3rm53n) — [79899994](https://stackoverflow.com/a/79899994)

### NativeWind, Expo, Metro and Storybook

- – [79556934](https://stackoverflow.com/q/79556934) Error to build React Native + Expo + Nativewind app. Error: Cannot find module 'nativewind/metro' (ShivamQmr) — [79557365](https://stackoverflow.com/a/79557365)
- – [79747457](https://stackoverflow.com/q/79747457) Nativewind classes being removed with Storybook (Ethan) — [79747555](https://stackoverflow.com/a/79747555)
- v4 [79813232](https://stackoverflow.com/q/79813232) How to define variables with the new version of Nativewind v4? (Raphaël Miroir) — [79816401](https://stackoverflow.com/a/79816401)
- v4 [80008985](https://stackoverflow.com/q/80008985) How to use @theme CSS variables from global.css in React Native Tabs tabBarStyle (NativeWind v5 / Tailwind v4) without duplicating colors? (Safeya Yasien) — [80009077](https://stackoverflow.com/a/80009077)

## [Layout and content](layout.md)

### Viewport, height chains, shrink, wrapping and overflow

- – [47925751](https://stackoverflow.com/q/47925751) How to fill the height of the viewport with tailwind css (bencarter78) — [79842784](https://stackoverflow.com/a/79842784)
- – [68858782](https://stackoverflow.com/q/68858782) Creating a Bootstrap-like grid system in TailwindCSS (Osama Mohammed) — [79632406](https://stackoverflow.com/a/79632406)
- – [75079019](https://stackoverflow.com/q/75079019) Tailwind CSS fallback for new screen length types such as "lvh", "svh" (Hiroki Yokoiwa) — [78998325](https://stackoverflow.com/a/78998325)
- – [76030147](https://stackoverflow.com/q/76030147) Input box is not full width (Boq7) — [76030397](https://stackoverflow.com/a/76030397)
- – [77419177](https://stackoverflow.com/q/77419177) Tailwind CSS height screen in mobile browser (Parviz) — [79026335](https://stackoverflow.com/a/79026335)
- – [79414999](https://stackoverflow.com/q/79414999) The cursor-pointer is not only active over the text (user29114910) — [79416312](https://stackoverflow.com/a/79416312)
- – [79507834](https://stackoverflow.com/q/79507834) Why a textarea is 1-line on desktop and 2-line on iOS (mobile)? (charnould) — [79508454](https://stackoverflow.com/a/79508454)
- v4 [79524003](https://stackoverflow.com/q/79524003) How can the listing of many repetitive identical height and width class names be shortened? (Moosa Haroon) — [79524009](https://stackoverflow.com/a/79524009)
- – [79570541](https://stackoverflow.com/q/79570541) How do I get a flex wrap element to shrink when it starts wrapping (basarat) — [79570636](https://stackoverflow.com/a/79570636)
- – [79606190](https://stackoverflow.com/q/79606190) Overflow: auto; content not scrollable in mobile landscape view (Jules Fremiot) — [79606487](https://stackoverflow.com/a/79606487)
- v4 [79651611](https://stackoverflow.com/q/79651611) Override taildwindcss flex-1 style in v4 (Ivo Udelsmann) — [79651615](https://stackoverflow.com/a/79651615)
- – [79674351](https://stackoverflow.com/q/79674351) Footer not at bottom of the page (El Pandario) — [79674432](https://stackoverflow.com/a/79674432)
- – [79686303](https://stackoverflow.com/q/79686303) Navbar works on desktop and iOS but overflows on Android (Mohammed Saraf Khan) — [79686534](https://stackoverflow.com/a/79686534)
- – [79705515](https://stackoverflow.com/q/79705515) In CSS, is it possible to make elements shrink by given order (TSR) — [79705863](https://stackoverflow.com/a/79705863)
- – [79768061](https://stackoverflow.com/q/79768061) Justify inner flex-box in center of parent div (Chris Crawshaw) — [79768066](https://stackoverflow.com/a/79768066)
- – [79773856](https://stackoverflow.com/q/79773856) Auto min width with max width limit in tailwindcss (Fonty) — [79773872](https://stackoverflow.com/a/79773872)
- – [79809280](https://stackoverflow.com/q/79809280) \`max-h-full\` seems to be ignored when \`h-fit\` is used in tailwindcss (bj0) — [79809311](https://stackoverflow.com/a/79809311)
- – [79854828](https://stackoverflow.com/q/79854828) CSS Grid/Flex Layout: Expandable stacked cards that should have specific height below fixed header with scrollable table content (Vasilije Bursac) — [79854846](https://stackoverflow.com/a/79854846)

### Grid tracks, alignment, overlays and positioning

- – [79427189](https://stackoverflow.com/q/79427189) How to center the last row in grid layout, when the number of elements and number of columns are opposite in parities? (jpesa) — [79427460](https://stackoverflow.com/a/79427460)
- – [79477461](https://stackoverflow.com/q/79477461) Tailwind CSS nested sub grid (Drin Velez) — [79477481](https://stackoverflow.com/a/79477481)
- v3 [79487838](https://stackoverflow.com/q/79487838) What am I doing wrong in my Tailwind timeline where my even items are not displaying over the line correctly? (GʀᴜᴍᴘʏCᴀᴛ) — [79488598](https://stackoverflow.com/a/79488598), [79488868](https://stackoverflow.com/a/79488868)
- – [79541558](https://stackoverflow.com/q/79541558) Problem with positioning close button in modal window (Marcif) — [79541694](https://stackoverflow.com/a/79541694)
- – [79627655](https://stackoverflow.com/q/79627655) Tailwind CSS grid-cols-auto not working (following YouTube tutorial) (Russelle Emmanuel Dumapal) — [79627664](https://stackoverflow.com/a/79627664)
- – [79676275](https://stackoverflow.com/q/79676275) Create layout boxes HTML and CSS (Henrique) — [79676344](https://stackoverflow.com/a/79676344)
- – [79682943](https://stackoverflow.com/q/79682943) Horizontally center last items in grid-system by using TailwindCSS utilities (Mr.Singh) — [79682965](https://stackoverflow.com/a/79682965)
- v4 [79763537](https://stackoverflow.com/q/79763537) How to make a pseudo-element span full width of grid container but align with specific grid item in Tailwind CSS? (DevWebTk) — [79763766](https://stackoverflow.com/a/79763766), [79763631](https://stackoverflow.com/a/79763631), [79763610](https://stackoverflow.com/a/79763610)
- v4 [79764220](https://stackoverflow.com/q/79764220) How to create a clean continuous grid border effect with gaps? (DevWebTk) — [79764242](https://stackoverflow.com/a/79764242)

### Sticky regions, clipping, scroll snap and spacing

- – [79030134](https://stackoverflow.com/q/79030134) Prevent shadow from being clipped when using overflow-y-auto (wyc) — [79030174](https://stackoverflow.com/a/79030174)
- v4 [79608402](https://stackoverflow.com/q/79608402) Tailwind snap-mandatory not working in Nextjs project (Clarence Lee) — [79608689](https://stackoverflow.com/a/79608689)
- v4 [79639600](https://stackoverflow.com/q/79639600) Tailwind v4 spacing utilities (space-x-\*, space-y-\*) broken on mobile Safari but work on desktop (user30642762) — [79640132](https://stackoverflow.com/a/79640132)
- – [79735127](https://stackoverflow.com/q/79735127) Two elements with a shared parent scrollbar and sticky headers (rozsazoltan) — [79735128](https://stackoverflow.com/a/79735128)
- v4 [79755533](https://stackoverflow.com/q/79755533) Two columns of unequal height how to make the shorter column sticky at its end (Angelo Orate) — [79755541](https://stackoverflow.com/a/79755541)

### Text truncation, wrapping, whitespace and writing direction

- – [53497656](https://stackoverflow.com/q/53497656) Tailwind: text-overflow: ellipsis? (Ced) — [79548945](https://stackoverflow.com/a/79548945)
- – [63977541](https://stackoverflow.com/q/63977541) Descenders of letters get cropped out when using -webkit-line-clamp with reduced line-height (No stupid questions) — [79689030](https://stackoverflow.com/a/79689030)
- v3 [71093772](https://stackoverflow.com/q/71093772) How to truncate text in TailwindCSS? (A Little Girl) — [79547838](https://stackoverflow.com/a/79547838)
- – [78787698](https://stackoverflow.com/q/78787698) Tailwind break-words doesn't exist, how to solve? (strangeQuirks) — [79978251](https://stackoverflow.com/a/79978251)
- – [78926734](https://stackoverflow.com/q/78926734) Tailwind CSS Problem with white-space not being applied (Hees) — [78926885](https://stackoverflow.com/a/78926885)
- – [79556563](https://stackoverflow.com/q/79556563) Safe keyword usage with Django-summernote inhibits word wrapping even with explicit word wrapping (meursault) — [79556723](https://stackoverflow.com/a/79556723), [79556695](https://stackoverflow.com/a/79556695)
- – [79634850](https://stackoverflow.com/q/79634850) css line-clamp continues to display text after limit (Tom) — [79634869](https://stackoverflow.com/a/79634869)
- v4 [79674328](https://stackoverflow.com/q/79674328) How does Tailwind support writing-mode? (rozsazoltan) — [79674329](https://stackoverflow.com/a/79674329)

### Inputs, native pickers, accessibility and hit targets

- – [15844868](https://stackoverflow.com/q/15844868) Can I make a textarea grow with text to a max height? (Darkenwolf) — [79508708](https://stackoverflow.com/a/79508708)
- – [71296535](https://stackoverflow.com/q/71296535) How to remove the increment/decrement buttons on number inputs using Tailwind CSS (Tyron) — [79732287](https://stackoverflow.com/a/79732287)
- – [72226003](https://stackoverflow.com/q/72226003) How to change the background-color of unchecked checkbox? (Yuray) — [79774659](https://stackoverflow.com/a/79774659)
- – [79409546](https://stackoverflow.com/q/79409546) How to show the date picker if I click the parent div after explictly hiding the date type input in React? (Gukkey) — [79409625](https://stackoverflow.com/a/79409625)
- v4 [79730527](https://stackoverflow.com/q/79730527) Readable cross-browser (webkit, moz) input slider styling using custom-variants (rozsazoltan) — [79730528](https://stackoverflow.com/a/79730528)
- – [79774854](https://stackoverflow.com/q/79774854) 'picker' is not recognized as a valid pseudo-element (Logothetic) — [79774902](https://stackoverflow.com/a/79774902)
- – [79776708](https://stackoverflow.com/q/79776708) Is it legal to use \`sr-only\` classname in tailwind? (dan kim) — [79776745](https://stackoverflow.com/a/79776745)

## [Visual effects and motion](effects.md)

### Image paths, opacity, cropping and gradients

- – [61531007](https://stackoverflow.com/q/61531007) Tailwind background-opacity (Martyn Ball) — [79553316](https://stackoverflow.com/a/79553316)
- – [63658218](https://stackoverflow.com/q/63658218) Tailwind CSS backgroundImage doesn't work for me (MrPepper) — [79837324](https://stackoverflow.com/a/79837324)
- – [64663368](https://stackoverflow.com/q/64663368) Background Image with opacity in TailwindCSS (Pranta) — [79837159](https://stackoverflow.com/a/79837159), [79837133](https://stackoverflow.com/a/79837133), [79837064](https://stackoverflow.com/a/79837064)
- v3 [64742287](https://stackoverflow.com/q/64742287) Background image not showing up with React + TailwindCSS (Fernando Correia) — [79775529](https://stackoverflow.com/a/79775529)
- v3 [71120394](https://stackoverflow.com/q/71120394) Is there a way to adjust the angle of the linear gradient? (badrianp) — [79868410](https://stackoverflow.com/a/79868410)
- – [79383521](https://stackoverflow.com/q/79383521) Image taking whole space with tailwind (ixx) — [79383666](https://stackoverflow.com/a/79383666)
- v4 [79458479](https://stackoverflow.com/q/79458479) How to set a backgroundImage in Tailwind CSS without tailwind.config.js? (vaishnavi kulbhaje) — [79459383](https://stackoverflow.com/a/79459383)
- – [79459700](https://stackoverflow.com/q/79459700) Invalid path setting in background image of tailwindcss with parcel (just Impartial) — [79459726](https://stackoverflow.com/a/79459726)
- v4 [79516049](https://stackoverflow.com/q/79516049) How to apply linear-gradient 'to left' in tailwind? (Ash) — [79516488](https://stackoverflow.com/a/79516488)
- v4 [79690921](https://stackoverflow.com/q/79690921) \`backgroundImage\` in tailwind.config.js not working after upgrade to TailwindCSS v4 (Chidimma Nworah) — [79727493](https://stackoverflow.com/a/79727493)
- v4 [79766143](https://stackoverflow.com/q/79766143) Placing text over a div with a set opacity background with Tailwind (Jim) — [79766165](https://stackoverflow.com/a/79766165)

### Shadows, rings, shapes and border effects

- – [68334126](https://stackoverflow.com/q/68334126) How to set correct shadow-color inside config to be rendered as RGB/RGBA? (Ihar Aliakseyenka) — [79559212](https://stackoverflow.com/a/79559212)
- – [79578358](https://stackoverflow.com/q/79578358) How to make an upside down trapezoid border with a gap in the middle for a navbar? (we aint) — [79578760](https://stackoverflow.com/a/79578760)
- – [79609975](https://stackoverflow.com/q/79609975) box-shadow on safari vs chrome (using TailwindCSS v3's ring class) (eskimo) — [79610124](https://stackoverflow.com/a/79610124)
- – [79706823](https://stackoverflow.com/q/79706823) Is using shadow-\[...\] the right way to create a custom box-shadow with spread in Tailwind? (idknojust) — [79707419](https://stackoverflow.com/a/79707419)
- – [79724498](https://stackoverflow.com/q/79724498) Hover ring is blocked by image in container (BFP) — [79725025](https://stackoverflow.com/a/79725025)
- – [79743215](https://stackoverflow.com/q/79743215) How to apply border-radius with border-image (gradient border) on a button placed over a gradient/video background (Muralikumar J) — [79743268](https://stackoverflow.com/a/79743268)
- – [79823522](https://stackoverflow.com/q/79823522) How can I create an outline that visually curves outward using utilities? (rozsazoltan) — [79823523](https://stackoverflow.com/a/79823523)

### Transitions, keyframes, timing, transforms and dialogs

- – [68306441](https://stackoverflow.com/q/68306441) Fade/transition tailwind class to something else over certain amount of time? (SeaBass) — [79544897](https://stackoverflow.com/a/79544897)
- – [70552422](https://stackoverflow.com/q/70552422) How to stop TailwindCSS animation after a set time (Fidel Castro) — [79570405](https://stackoverflow.com/a/79570405), [79570372](https://stackoverflow.com/a/79570372), [79570220](https://stackoverflow.com/a/79570220)
- v4 [79393540](https://stackoverflow.com/q/79393540) How to use @keyframes in Tailwind CSS version 4? (Zayd) — [79393666](https://stackoverflow.com/a/79393666)
- – [79426597](https://stackoverflow.com/q/79426597) How to delay only certain animations of the element in tailwind css? (havaka) — [79426768](https://stackoverflow.com/a/79426768)
- – [79451117](https://stackoverflow.com/q/79451117) How to design rotating cube with text and image changing Hero section in Next.JS , Tailwind CSS and Framer Motion? (Sidath) — [79453913](https://stackoverflow.com/a/79453913), [79453739](https://stackoverflow.com/a/79453739)
- v4 [79570126](https://stackoverflow.com/q/79570126) how to define multiple custom animations with TailwindCSS v4 (Chris Hunter-Johnson) — [79570154](https://stackoverflow.com/a/79570154)
- – [79643578](https://stackoverflow.com/q/79643578) How can I apply @starting-style formatting to a dialog element using only classes? (rozsazoltan) — [79643579](https://stackoverflow.com/a/79643579)
- – [79700038](https://stackoverflow.com/q/79700038) translate-y-full makes a slide up animation completely stop working? (iforkpeopleshardwork) — [79700069](https://stackoverflow.com/a/79700069)
- – [79743803](https://stackoverflow.com/q/79743803) Trying to create a trail effect when the mouse pointer moves (Raihan89) — [79743874](https://stackoverflow.com/a/79743874)
- – [79764223](https://stackoverflow.com/q/79764223) How to show audio waveform inside the player (like Telegram voice messages) in Vue + Tailwind? (RashidCoder) — [79764229](https://stackoverflow.com/a/79764229)
- – [79932033](https://stackoverflow.com/q/79932033) Transition a \`\<dialog\>\` open with Tailwind CSS (Andy E) — [79932050](https://stackoverflow.com/a/79932050)

## [Editor diagnostics](editor.md)

### IntelliSense detection, workspace, completion and class contexts

- – [61343447](https://stackoverflow.com/q/61343447) Tailwind CSS IntelliSense plugin just isn't working on my VSCode (Daze) — [79808707](https://stackoverflow.com/a/79808707), [79808734](https://stackoverflow.com/a/79808734)
- – [64297035](https://stackoverflow.com/q/64297035) Tailwind CSS IntelliSense for VS Code gives me suggestions from another project (ajohnson10209) — [79938144](https://stackoverflow.com/a/79938144), [79938137](https://stackoverflow.com/a/79938137)
- – [66614875](https://stackoverflow.com/q/66614875) How can I enable TailwindCSS IntelliSense outside of "className"? (fruxo) — [79561549](https://stackoverflow.com/a/79561549)
- – [71681367](https://stackoverflow.com/q/71681367) React Native - Tailwind CSS autocomplete in VSCode for twrnc package (Pushprajsinh Chudasama) — [79525636](https://stackoverflow.com/a/79525636)
- – [72210024](https://stackoverflow.com/q/72210024) Tailwind CSS IntelliSense extension crashes with TypeError: Cannot read properties of undefined (Daza) — [79938100](https://stackoverflow.com/a/79938100)
- – [78920122](https://stackoverflow.com/q/78920122) when I updated my angular application to v18, tailwind intellisense extension stop works (devjosesaz2) — [79546630](https://stackoverflow.com/a/79546630)
- v4 [79394239](https://stackoverflow.com/q/79394239) VSCode Tailwind CSS Intellisense autocompletion and suggestions not working after installing Tailwind v4 (DEV) — [79433860](https://stackoverflow.com/a/79433860)
- – [79451567](https://stackoverflow.com/q/79451567) How to show TailwindCSS classes before functions on VSCode autocomplete suggestions (aanish27) — [79451693](https://stackoverflow.com/a/79451693)
- – [79521832](https://stackoverflow.com/q/79521832) How to Get TailwindCSS IntelliSense for twrnc in VSCode? (Shrabya) — [79522227](https://stackoverflow.com/a/79522227)
- v4 [79557932](https://stackoverflow.com/q/79557932) Tailwind CSS V4.1 having issue with VS code auto-complete suggestion for my Vite React project (saugat karki) — [79558016](https://stackoverflow.com/a/79558016)
- – [79560191](https://stackoverflow.com/q/79560191) Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes (Harry Northover) — [79561483](https://stackoverflow.com/a/79561483)
- – [79581116](https://stackoverflow.com/q/79581116) Tailwind CSS Intellisense autocomplete does not work in React+Vite project (IgorArnaut) — [79581167](https://stackoverflow.com/a/79581167)
- v4 [79666991](https://stackoverflow.com/q/79666991) Linting not working from TailwindCSS v4 when using TailwindCSS IntelliSense (Jun Jang) — [79667278](https://stackoverflow.com/a/79667278)

### At-rule warnings, validators and formatting conflicts

- v3 [47607602](https://stackoverflow.com/q/47607602) How to add a @tailwind CSS rule to CSS checker (Steve Lee) — [79551543](https://stackoverflow.com/a/79551543)
- – [61443484](https://stackoverflow.com/q/61443484) How to solve "semi-colon expected" warnings (css-semicolonexpected) (Kingsley F.D.) — [79842825](https://stackoverflow.com/a/79842825)
- v3 [71648391](https://stackoverflow.com/q/71648391) duplicate "Unknown at rule @apply css(unknownAtRules)" errors in Vue.js project (Muhammad Mahmoud) — [80015246](https://stackoverflow.com/a/80015246), [79545124](https://stackoverflow.com/a/79545124)
- – [72161637](https://stackoverflow.com/q/72161637) Unexpected unknown at-rule "@tailwind" scss/at-rule-no-unknown (Axel) — [79544912](https://stackoverflow.com/a/79544912)
- – [79394642](https://stackoverflow.com/q/79394642) non-removable extra whitespace formatting after a colon, which creates an error in VSCode (jj j) — [79394997](https://stackoverflow.com/a/79394997)
- – [79431870](https://stackoverflow.com/q/79431870) VSCode Misinterprets SASS Interpolation Syntax with \`@apply\`, Showing False Validation Errors (Alex Pappas) — [79432365](https://stackoverflow.com/a/79432365)
- – [79434073](https://stackoverflow.com/q/79434073) Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply" (rozsazoltan) — [79689918](https://stackoverflow.com/a/79689918), [79449440](https://stackoverflow.com/a/79449440)
- v4 [79513015](https://stackoverflow.com/q/79513015) Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant, @apply, @source, @reference in global.css (Moazzam Sonu) — [79513027](https://stackoverflow.com/a/79513027)
- – [79693547](https://stackoverflow.com/q/79693547) Why is @apply underlined in my Tailwind CSS input file in VS Code? (idknojust) — [79693787](https://stackoverflow.com/a/79693787)
- – [79860030](https://stackoverflow.com/q/79860030) html-validate class-pattern: How to allow Tailwind CSS syntax while enforcing kebab-case? (Kevin Dodiya) — [79860078](https://stackoverflow.com/a/79860078)

## Additional CSS citations

These four answers support the guides but fall outside the 526-question Tailwind selection.

- – [9459062](https://stackoverflow.com/q/9459062) In which order do CSS stylesheets override? (ian5v) — [79777970](https://stackoverflow.com/a/79777970)
- – [76541191](https://stackoverflow.com/q/76541191) white-space: nowrap with flex: 1; child width too small to fit text (bonzo7aab) — [76541474](https://stackoverflow.com/a/76541474)
- – [79272010](https://stackoverflow.com/q/79272010) How to ignore the scrollbar width when set an element's width? (rozsazoltan) — [79272231](https://stackoverflow.com/a/79272231)
- – [79648382](https://stackoverflow.com/q/79648382) How to import a CSS font conditional on `html[lang]` attribute (Anton Strogonoff) — [79648397](https://stackoverflow.com/a/79648397)

## Additional GitHub discussion snapshot

- [TailwindLabs Discussion 19020](https://github.com/tailwindlabs/tailwindcss/discussions/19020): Which Tailwind CSS v4 namespace matches a v3 theme key? — accepted answer by rozsazoltan. Raw snapshot: `discussions/tailwindlabs/tailwindcss/19020/{question,answer,comments}.md`; reconciled lookup: [v3 theme keys to v4 namespaces](theme-migration.md).
