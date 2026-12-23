# Stack Overflow case index (Vue 3)

Search by error, library, question number or tag. Read the linked guide first. Each question number also locates `stackoverflow/rozsazoltan/<id>/{question,tags,answer}.md` in the source repository. Links on answer IDs open the original posts by [rozsazoltan](https://stackoverflow.com/users/rozsazoltan?tab=answers). Titles identify the original questions; their authors are credited alongside them. See [Stack Overflow content licensing](https://stackoverflow.com/help/licensing).

Snapshot: 2026-12-22 UTC. Out of 840 archived questions, this index includes every Vue or Nuxt family tag (any tag containing `vue`, any `nuxt*` tag, or `pinia`): **122 questions and 131 answers**. Every question and answer appears once, grouped by primary symptom. `tailwind` marks the 34 questions that also carry a Tailwind CSS tag. The archive has no scores. Multiple answers can reflect updates, incompatible versions or different approaches; do not combine them blindly.

## Archive lookup

If Stack Overflow is blocked (including HTTP 403), unavailable or behind a login, use the GitHub snapshot instead.

1. For a `/q/` link, use the question ID directly. For an `/a/` link, search this index for the exact answer URL and take the `/q/` ID on the same row. The folder name is **never the answer ID**.
2. Open `https://github.com/rozsazoltan/primitives/tree/c46ccf7464670f13eb3c937722f5cc4d4b0a5349/stackoverflow/rozsazoltan/<question_id>/`. Read `question.md` for context, `tags.md` for version clues and `answer.md` for the author's solutions.
3. Match `Answer ID` in `answer.md` if a specific answer was cited. Otherwise review every `## Answer i of N` section. Cite the GitHub file as an archived snapshot, not a live check.

Archived answers record past questions and may target older framework, compiler or package versions. Check [sources.md](sources.md) and the installed project docs before applying an API.

## [Reactivity, refs and composables](reactivity-composables.md)

### Watchers, computed, refs and composable state

- [72306471](https://stackoverflow.com/q/72306471) 'How to manually stop a watcher?' (Artur Müller Romanov) — [79192473](https://stackoverflow.com/a/79192473)
- [76032533](https://stackoverflow.com/q/76032533) 'Data error not coming from Vue 3 browser refresh' (Beggy) — [76032628](https://stackoverflow.com/a/76032628)
- [76574404](https://stackoverflow.com/q/76574404) 'Vuejs 3 query value in Json Object based on key' (user2239318) — [76574664](https://stackoverflow.com/a/76574664)
- [76582083](https://stackoverflow.com/q/76582083) 'Vue.js iterate complex object by data key' (user2239318) — [76582749](https://stackoverflow.com/a/76582749)
- [76811570](https://stackoverflow.com/q/76811570) 'Vue list component doesn't render object attributes' (Ruben Pari) — [76812673](https://stackoverflow.com/a/76812673)
- [78181069](https://stackoverflow.com/q/78181069) 'Assign a method to a var?' (panthro) — [78181287](https://stackoverflow.com/a/78181287)
- [78193313](https://stackoverflow.com/q/78193313) 'Can't access specific object value of array of objects in Vue 3 deep watcher' (Ludwig Loth) — [78193516](https://stackoverflow.com/a/78193516)
- [78361134](https://stackoverflow.com/q/78361134) 'Checkbox Uncheck does not refresh table in Vue' (artistAhmed) — [78361394](https://stackoverflow.com/a/78361394)
- [78441002](https://stackoverflow.com/q/78441002) 'Object is possibly 'undefined' in vue3 typescript' (user824624) — [78441162](https://stackoverflow.com/a/78441162)
- [78953364](https://stackoverflow.com/q/78953364) 'How to access dynamically defined ref' (Nicolas) — [78954103](https://stackoverflow.com/a/78954103)
- [79403873](https://stackoverflow.com/q/79403873) 'How can recreate a React useState in Vue?' (youssefrag) — [79403907](https://stackoverflow.com/a/79403907), [79403889](https://stackoverflow.com/a/79403889)
- [79864980](https://stackoverflow.com/q/79864980) 'Computed list not updating correctly when merging reactive and non‑reactive arrays' (Sheikh ShihabAhamed) — [79865138](https://stackoverflow.com/a/79865138)
- [79893889](https://stackoverflow.com/q/79893889) 'How to correctly react to a promise in Vue/axios' (SK19) — [79893895](https://stackoverflow.com/a/79893895)

### Async data, forms and DOM state

- [76491144](https://stackoverflow.com/q/76491144) 'Input clientWidth and scrollWidth are always equal' (baitendbidz) — [76504693](https://stackoverflow.com/a/76504693)
- [76514752](https://stackoverflow.com/q/76514752) 'VueJS handling errors from api call on form component' (nearprinciple) — [76515226](https://stackoverflow.com/a/76515226)
- [76981974](https://stackoverflow.com/q/76981974) 'How to Increment Table Index in Nested Loop (Vue.js 3)' (Tay Zar Aung) — [76982054](https://stackoverflow.com/a/76982054)
- [78291100](https://stackoverflow.com/q/78291100) 'How to get the object of the currently selected option in a dropdown list when using Vue.js 3?' (mrjayviper) — [78291305](https://stackoverflow.com/a/78291305)
- [80012793](https://stackoverflow.com/q/80012793) 'How to avoid rendering delays when switching from text to dynamic selects?' (Adrian Mañas) — [80012807](https://stackoverflow.com/a/80012807)

## [Components, templates, events and slots](components-patterns.md)

### Props, emits, v-model, slots and template compilation

- [75458911](https://stackoverflow.com/q/75458911) 'Vuejs v-model with 2-dimensional array dynamic name' (mpalencia) — [76535269](https://stackoverflow.com/a/76535269)
- [76493412](https://stackoverflow.com/q/76493412) 'In Vue3 how to transfer async data to the child component' (Samuel) — [76493440](https://stackoverflow.com/a/76493440)
- [76517623](https://stackoverflow.com/q/76517623) 'Vue.js 3 - instance without a component?' (boreg) — [76517700](https://stackoverflow.com/a/76517700)
- [76523156](https://stackoverflow.com/q/76523156) 'component is not defined, Vue' (arman0182) — [76523342](https://stackoverflow.com/a/76523342)
- [76571246](https://stackoverflow.com/q/76571246) 'why is my generic v-for key giving a type error in Vue 3.3?' (Soviut) — [76589442](https://stackoverflow.com/a/76589442)
- [76609691](https://stackoverflow.com/q/76609691) 'How to use Vue 3 with JSX syntax in CDN mode？' (XGG) — [76609794](https://stackoverflow.com/a/76609794)
- [76631123](https://stackoverflow.com/q/76631123) 'Vue js reach child components child from parent' (Bálint Háló) — [76631193](https://stackoverflow.com/a/76631193)
- [77076816](https://stackoverflow.com/q/77076816) 'vue.js @emit is not picked up by parent' (M.Koops) — [77076849](https://stackoverflow.com/a/77076849)
- [78267121](https://stackoverflow.com/q/78267121) 'How to expose @click event handler on a slot to parent so the parent can bind it to an element passed to that slot with v-bind like in Vuetify?' (FieryRider) — [78267617](https://stackoverflow.com/a/78267617)
- [78288324](https://stackoverflow.com/q/78288324) 'Failed to resolve component: google-pay-button' (user24059324) — [78288460](https://stackoverflow.com/a/78288460)
- [78571078](https://stackoverflow.com/q/78571078) 'Vue: Access v-slot variables from JS' (Nicola Carminati) — [78571222](https://stackoverflow.com/a/78571222)
- [78994023](https://stackoverflow.com/q/78994023) 'Vue3 @update:modelValue NOT working on objects?' (igorludi) — [78994235](https://stackoverflow.com/a/78994235)
- [78997409](https://stackoverflow.com/q/78997409) 'Vue - passing a data list to child component' (Chobbit) — [78997433](https://stackoverflow.com/a/78997433)
- [79707840](https://stackoverflow.com/q/79707840) 'VueJs emit event to parent template' (Ohranj) — [79707852](https://stackoverflow.com/a/79707852)

### Template refs, DOM manipulation and events

- [76539043](https://stackoverflow.com/q/76539043) 'Vuejs: How to edit name and insert icon in b-form-file' (Miedkes) — [76539232](https://stackoverflow.com/a/76539232)
- [76841022](https://stackoverflow.com/q/76841022) 'adding image in between v-for in vuetify' (LunaNona) — [76841047](https://stackoverflow.com/a/76841047)
- [76912815](https://stackoverflow.com/q/76912815) 'unable to set property disable to a button' (Amrmsmb) — [76912989](https://stackoverflow.com/a/76912989)
- [76913419](https://stackoverflow.com/q/76913419) 'How context bind on click in Vue?' (Viktor Bylbas) — [76913676](https://stackoverflow.com/a/76913676)
- [76939350](https://stackoverflow.com/q/76939350) 'How to change HTML before confirm-prompt?' (jaheraho) — [76939475](https://stackoverflow.com/a/76939475)
- [77562630](https://stackoverflow.com/q/77562630) 'Can't resize a div at the click of button in Vue.js 3' (user22190533) — [77562732](https://stackoverflow.com/a/77562732)
- [77651642](https://stackoverflow.com/q/77651642) 'Javascript submit button not working in VueJS table' (Darreck Bercasio) — [77651898](https://stackoverflow.com/a/77651898)
- [78290712](https://stackoverflow.com/q/78290712) 'How to display a list in a columnar fashion in Vue.js 3?' (mrjayviper) — [78290958](https://stackoverflow.com/a/78290958)
- [79404631](https://stackoverflow.com/q/79404631) 'How to open modal located in child component from parent when button clicked?' (base) — [79404644](https://stackoverflow.com/a/79404644)
- [79439761](https://stackoverflow.com/q/79439761) 'Why is a third image briefly shown during flip animation in Vue.js?' (mathbreaker) — [79439820](https://stackoverflow.com/a/79439820)

## [Routing, data boundaries and VueUse](routing-state-vueuse.md)

### Vue Router, Nuxt and layouts

- [47970411](https://stackoverflow.com/q/47970411) 'Reload routes not working with Vue Router' (BeeLee) — [79408532](https://stackoverflow.com/a/79408532)
- [66931102](https://stackoverflow.com/q/66931102) 'How can I implement a multi-language switch in Nuxt?' (Chang Day) — [76117436](https://stackoverflow.com/a/76117436)
- [76016812](https://stackoverflow.com/q/76016812) 'Ziggy Router Defaulting to Query String' (Starquest) — [76016893](https://stackoverflow.com/a/76016893)
- [76021044](https://stackoverflow.com/q/76021044) 'Custom layout using components' (EdMadd) — [76021207](https://stackoverflow.com/a/76021207)
- [76052022](https://stackoverflow.com/q/76052022) 'Problem with ionic/vue router animation bleeds' (baimyrza beishenaliev) — [76063144](https://stackoverflow.com/a/76063144)
- [76058173](https://stackoverflow.com/q/76058173) 'Vue cant pass params on this.$router.push' (Filip Simin) — [76061338](https://stackoverflow.com/a/76061338)
- [76423798](https://stackoverflow.com/q/76423798) 'How to do multiple nested route with Vue3?' (Elnaz) — [76423896](https://stackoverflow.com/a/76423896)
- [77156892](https://stackoverflow.com/q/77156892) 'How to reload the same route in vue 3 (vue-router 4)' (Ivan\_OFF) — [79264277](https://stackoverflow.com/a/79264277)
- [77792682](https://stackoverflow.com/q/77792682) 'Redirecting of HTTP request on Vite-Vue app - DEV mode' (Wojciech) — [77793555](https://stackoverflow.com/a/77793555)
- [79609843](https://stackoverflow.com/q/79609843) 'Convert Laravel routes with params in a vue template component' (paul kendal23) — [79610337](https://stackoverflow.com/a/79610337)
- [79828991](https://stackoverflow.com/q/79828991) 'Vue/Laravel - Mail URL mismatch leads to app root' (Mahmoud Tarek Mahmoud) — [79829001](https://stackoverflow.com/a/79829001)

### Inertia, backend integration and realtime data

- [76385991](https://stackoverflow.com/q/76385991) 'Vue 3 - Laravel - Inertia Partial reloading not working properly' (Aleksandar Đokić) — [76400021](https://stackoverflow.com/a/76400021)
- [77719833](https://stackoverflow.com/q/77719833) '401 (Unauthorized) when subscribing to private-channel in Pusher (Vue/Laravel)' (Artur Müller Romanov) — [77757504](https://stackoverflow.com/a/77757504)

## [Build, tooling, testing and upgrades](quality-testing.md)

### Vite, plugins and asset resolution

- [76041659](https://stackoverflow.com/q/76041659) 'npm run dev command not working Laravel 8 + vue js 3 project' (Narakaya) — [76042097](https://stackoverflow.com/a/76042097)
- [76524311](https://stackoverflow.com/q/76524311) 'How to dynamically load markdown files into vue?' (Chiara Ani) — [76525009](https://stackoverflow.com/a/76525009)
- [77062994](https://stackoverflow.com/q/77062994) 'My Application is Loading CSS files twice?' (ii iml0sto1) — [77200925](https://stackoverflow.com/a/77200925)
- [77697532](https://stackoverflow.com/q/77697532) 'serving static assets from publicdir not working' (Alex) — [77700804](https://stackoverflow.com/a/77700804)
- [77707071](https://stackoverflow.com/q/77707071) 'InertiaJS - Vue - Laravel : Utilizing CSS Files' (ahmad kharabsheh) — [77707083](https://stackoverflow.com/a/77707083)
- [78382596](https://stackoverflow.com/q/78382596) 'Trouble with vite-plugin-markdown: Config Loading Error' (소고기얌) — [78382748](https://stackoverflow.com/a/78382748)
- [78392528](https://stackoverflow.com/q/78392528) 'React app in Vue using webpack5 Module federation' (Magento 2) — [78441755](https://stackoverflow.com/a/78441755)
- [79563642](https://stackoverflow.com/q/79563642) '.ddev, laravel, inertia Uncaught TypeError: Failed to resolve module specifier "vue". Relative references must start with either "/", "./", or "../"' (Mateo) — [79566187](https://stackoverflow.com/a/79566187)
- [79830552](https://stackoverflow.com/q/79830552) 'VueJS blank page' (Dave33) — [79830665](https://stackoverflow.com/a/79830665)
- [80020674](https://stackoverflow.com/q/80020674) 'How to import jQuery in Vue3 project' (user30935374) — [80020693](https://stackoverflow.com/a/80020693)

### Testing, editor tooling and version adoption

- [76975339](https://stackoverflow.com/q/76975339) 'Vue 3 - Testing ref's focus() method' (Gideon Oduro) — [76975692](https://stackoverflow.com/a/76975692)
- [78892779](https://stackoverflow.com/q/78892779) 'How to use Vue Vapor mode beta?' (MacGregor) — [79774494](https://stackoverflow.com/a/79774494)
- [79443372](https://stackoverflow.com/q/79443372) 'Opening a file located on WSL with VSCode from the command line' (rozsazoltan) — [79443373](https://stackoverflow.com/a/79443373)

## UI libraries and third-party integrations

PrimeVue, Vuetify, BootstrapVue, ECharts, Nuxt UI, animation and print integrations. Vendor APIs change frequently; verify against the installed library version.

- [71879603](https://stackoverflow.com/q/71879603) 'Does Bulma Buefy support Vue.js 3?' (John) — [79694407](https://stackoverflow.com/a/79694407)
- [76037337](https://stackoverflow.com/q/76037337) 'PrimeVue theme change' (dymek662) — [76037735](https://stackoverflow.com/a/76037735)
- [76481570](https://stackoverflow.com/q/76481570) 'How to lower space between label and field for Vuetify input controls?' (baitendbidz) — [76505324](https://stackoverflow.com/a/76505324)
- [76486864](https://stackoverflow.com/q/76486864) 'show few datas(ticks) more than than max in y axis in apex chart' (Salil Rajkarnikar) — [76543677](https://stackoverflow.com/a/76543677)
- [76545363](https://stackoverflow.com/q/76545363) 'Baseline alignment of VTextField and VSelect' (Parakoos) — [76545532](https://stackoverflow.com/a/76545532)
- [76787049](https://stackoverflow.com/q/76787049) 'Rendering object as Dropdown in PrimeVue' (nrgyzer) — [76793844](https://stackoverflow.com/a/76793844)
- [76982967](https://stackoverflow.com/q/76982967) 'How can I make a PrimeVue TabPanel fill the available vertical space and scroll the content inside the tabs' (user1165215) — [76983140](https://stackoverflow.com/a/76983140), [76983059](https://stackoverflow.com/a/76983059)
- [76983323](https://stackoverflow.com/q/76983323) 'Vue Transition not working with v-autocomplete' (KorbenDose) — [76983341](https://stackoverflow.com/a/76983341)
- [77692515](https://stackoverflow.com/q/77692515) 'v-img not showing image from folder' (thefonso) — [77693223](https://stackoverflow.com/a/77693223), [77693147](https://stackoverflow.com/a/77693147)
- [78187400](https://stackoverflow.com/q/78187400) 'Problem generating pie charts in Vue (ECharts)' (matheus1714) — [78188257](https://stackoverflow.com/a/78188257)
- [78374501](https://stackoverflow.com/q/78374501) 'Mixing Scrolltrigger with Lenis in a Nuxt project' (Maël Ar) — [78378719](https://stackoverflow.com/a/78378719)
- [78440645](https://stackoverflow.com/q/78440645) 'Paged.js in Vue 3 ignores page-break attempts' (Raimonds Liepiņš) — [78440741](https://stackoverflow.com/a/78440741)
- [78448091](https://stackoverflow.com/q/78448091) 'How can I set width and height of a vue-echart? (not canvas width and height)' (PyKKe) — [78449262](https://stackoverflow.com/a/78449262), [78448462](https://stackoverflow.com/a/78448462)
- [78460231](https://stackoverflow.com/q/78460231) 'Vuejs 2 Multilevel Dropdown' (dkrks) — [78460558](https://stackoverflow.com/a/78460558)
- [78982962](https://stackoverflow.com/q/78982962) 'Primevue FileUpload component custom error messages' (guyaloni) — [78990293](https://stackoverflow.com/a/78990293)
- [78989595](https://stackoverflow.com/q/78989595) 'PrimeVue FileUpload - Handle server upload error' (guyaloni) — [78989654](https://stackoverflow.com/a/78989654)
- [79502923](https://stackoverflow.com/q/79502923) 'How to disable changing the value of &lt;InputNumber&gt; component using up, down, etc. arrows?' (DZN) — [79503014](https://stackoverflow.com/a/79503014)
- [79509101](https://stackoverflow.com/q/79509101) 'PrimeVue Theme Styles' (Asking) — [79509140](https://stackoverflow.com/a/79509140)
- [79509525](https://stackoverflow.com/q/79509525) 'How to make PrimeVue InputNumber component use period character as decimal separator instead of comma?' (DZN) — [79509619](https://stackoverflow.com/a/79509619)
- [79707839](https://stackoverflow.com/q/79707839) 'How to change Tree folder icon in Ant Vue Design with another SVG?' (Abolfazl Soheilyfar) — [79707887](https://stackoverflow.com/a/79707887)

## Tailwind CSS and styling overlap

These questions carry both Vue/Nuxt and Tailwind CSS tags. Answers may mix component behavior with styling advice; check the Tailwind CSS package (when installed) for current Tailwind guidance.

- tailwind [61443484](https://stackoverflow.com/q/61443484) 'How to solve "semi-colon expected" warnings (css-semicolonexpected)' (Kingsley F.D.) — [79842825](https://stackoverflow.com/a/79842825)
- tailwind [61949967](https://stackoverflow.com/q/61949967) 'How do I add tailwindcss to vite version 0 to 3? (not including V4)' (Denis Tsoi) — [79538862](https://stackoverflow.com/a/79538862)
- tailwind [62449707](https://stackoverflow.com/q/62449707) 'Compile Tailwind CSS with imported custom SCSS components' (ntt) — [79545135](https://stackoverflow.com/a/79545135)
- tailwind [62688037](https://stackoverflow.com/q/62688037) 'Can use both Tailwind CSS and Bootstrap at the same time?' (East2wood) — [79561845](https://stackoverflow.com/a/79561845)
- tailwind [71648391](https://stackoverflow.com/q/71648391) 'duplicate "Unknown at rule @apply css(unknownAtRules)" errors in Vue.js project' (Muhammad Mahmoud) — [80015246](https://stackoverflow.com/a/80015246), [79545124](https://stackoverflow.com/a/79545124)
- tailwind [71884737](https://stackoverflow.com/q/71884737) 'Why is the first class more important than the latter?' (akoneko47) — [79418220](https://stackoverflow.com/a/79418220)
- tailwind [72499293](https://stackoverflow.com/q/72499293) 'Passing dynamic arbitrary values not working via JavaScript variables' (Ezra Butler) — [79798598](https://stackoverflow.com/a/79798598)
- tailwind [78963471](https://stackoverflow.com/q/78963471) 'Tailwind Peer class not working while using Vue components' (8SIXSector) — [78965168](https://stackoverflow.com/a/78965168)
- tailwind [79401500](https://stackoverflow.com/q/79401500) 'Inter font not working on Safari and causing strange spacing' (Giuliano Maradei) — [79401892](https://stackoverflow.com/a/79401892)
- tailwind [79421166](https://stackoverflow.com/q/79421166) 'TailwindCSS styling is not applied' (kerner1000) — [79421171](https://stackoverflow.com/a/79421171)
- tailwind [79427624](https://stackoverflow.com/q/79427624) 'Cannot apply unknown utility class rounded-r-lg, but it's a valid TailwindCSS class' (dennis\_10-33) — [79427728](https://stackoverflow.com/a/79427728)
- tailwind [79434073](https://stackoverflow.com/q/79434073) 'Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"' (rozsazoltan) — [79689918](https://stackoverflow.com/a/79689918), [79449440](https://stackoverflow.com/a/79449440)
- tailwind [79485977](https://stackoverflow.com/q/79485977) 'Puppeteer not injecting pageNumbers and totalPages using TailwindCSS' (Mamabologtub) — [79486074](https://stackoverflow.com/a/79486074)
- tailwind [79530232](https://stackoverflow.com/q/79530232) 'How to remove unused Tailwindcss v4 classes when building a library with Vite?' (Ebraheem Al-hetari) — [79530290](https://stackoverflow.com/a/79530290)
- tailwind [79552042](https://stackoverflow.com/q/79552042) 'Tailwind padding settings for container' (ZloiGoroh) — [79552161](https://stackoverflow.com/a/79552161)
- tailwind [79584982](https://stackoverflow.com/q/79584982) 'How to correctly configure tailwindcss with nuxt3 and apply styles to content?' (thiebo) — [79592848](https://stackoverflow.com/a/79592848)
- tailwind [79591709](https://stackoverflow.com/q/79591709) 'Tailwind@4 can no able in Storybook@8' (shan zi) — [79592511](https://stackoverflow.com/a/79592511)
- tailwind [79623782](https://stackoverflow.com/q/79623782) 'Deploy not showing Tailwind classes in Nuxt3' (Lorenzo Tripodi) — [79623806](https://stackoverflow.com/a/79623806)
- tailwind [79679236](https://stackoverflow.com/q/79679236) 'Use Vite aliases with TailwindCSS @reference directive' (Cereal Killer) — [79679616](https://stackoverflow.com/a/79679616), [79687963](https://stackoverflow.com/a/79687963)
- tailwind [79695209](https://stackoverflow.com/q/79695209) 'Tailwind Typography Not Applying prose styles to Nuxt Content v3 (was working in Nuxt content v2)' (BATMAN\_2008) — [79695284](https://stackoverflow.com/a/79695284)
- tailwind [79695218](https://stackoverflow.com/q/79695218) 'Custom colors are not working as expected, despite the CSS-first declaration' (Lulceltech) — [79695235](https://stackoverflow.com/a/79695235)
- tailwind [79702260](https://stackoverflow.com/q/79702260) 'Use of iconify/tailwind4 plugin with vue dynamic class names' (Cereal Killer) — [79702284](https://stackoverflow.com/a/79702284)
- tailwind [79716345](https://stackoverflow.com/q/79716345) 'How to add custom color for theming in Nuxt UI?' (DazzRune) — [79716389](https://stackoverflow.com/a/79716389)
- tailwind [79718853](https://stackoverflow.com/q/79718853) 'Tailwind 3 not recognizing width/height rules when elements are loaded dynamically' (BoundForGlory) — [79718905](https://stackoverflow.com/a/79718905)
- tailwind [79743663](https://stackoverflow.com/q/79743663) 'How to use @apply in Tailwind v4?' (van\_folmert) — [79743713](https://stackoverflow.com/a/79743713)
- tailwind [79748119](https://stackoverflow.com/q/79748119) 'Tailwind layer classes added twice' (van\_folmert) — [79748371](https://stackoverflow.com/a/79748371)
- tailwind [79753222](https://stackoverflow.com/q/79753222) '\`@import "tailwindcss";\` does not work when used in a file with an \`.scss\` extension' (Michele Bianchi) — [79753232](https://stackoverflow.com/a/79753232)
- tailwind [79757491](https://stackoverflow.com/q/79757491) 'nuxtjs button component has several size style with tailwindcss. cannot use different size in one place. all are getting the lagest button size' (Gayashan) — [79757550](https://stackoverflow.com/a/79757550)
- tailwind [79764223](https://stackoverflow.com/q/79764223) 'How to show audio waveform inside the player (like Telegram voice messages) in Vue + Tailwind?' (RashidCoder) — [79764229](https://stackoverflow.com/a/79764229)
- tailwind [79797462](https://stackoverflow.com/q/79797462) 'How to properly configure Tailwind v4 with @tailwindcss/vite in a monorepo for shared UI components?' (Amin) — [79797567](https://stackoverflow.com/a/79797567)
- tailwind [79807587](https://stackoverflow.com/q/79807587) 'Is it possible to customize the speed of the Nuxt UI Marquee component?' (m477h145h3rm53n) — [79807600](https://stackoverflow.com/a/79807600)
- tailwind [79878969](https://stackoverflow.com/q/79878969) 'Nuxt Fonts does not generate the correct \`@font-face\` when the font is set as the default font in TailwindCSS v4' (rozsazoltan) — [79997270](https://stackoverflow.com/a/79997270), [79878970](https://stackoverflow.com/a/79878970)
- tailwind [79879288](https://stackoverflow.com/q/79879288) 'Nuxt Fonts with TailwindCSS v4 not loaded if using \`@theme inline\` instead of \`@theme\`' (rozsazoltan) — [79879293](https://stackoverflow.com/a/79879293), [79879289](https://stackoverflow.com/a/79879289)
- tailwind [79899969](https://stackoverflow.com/q/79899969) 'How to set a custom color for Nuxt UI UChip?' (m477h145h3rm53n) — [79899994](https://stackoverflow.com/a/79899994)
