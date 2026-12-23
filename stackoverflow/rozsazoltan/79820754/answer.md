# Stack Overflow Question 79820754 — Answers

- Question ID: 79820754
- Question title: Shipping a UI package alongside projects in a monorepo
- Question URL: https://stackoverflow.com/questions/79820754/shipping-a-ui-package-alongside-projects-in-a-monorepo
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79820755
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79820754/shipping-a-ui-package-alongside-projects-in-a-monorepo/79820755#79820755
- Question author: rozsazoltan

### Answer Markdown

### Eliminating duplicate TailwindCSS builds

Well, the fundamental mistake is assuming that the UI package needs TailwindCSS or Vite (or any bundler) in this situation. In reality, it does not need TailwindCSS at all. If the UI package's components properly include the TailwindCSS utilities within themselves, then it is the final project/app that must generate the CSS, and it is the project's responsibility to correctly handle the UI package in its source.

So as a first step, remove TailwindCSS and the Vite plugin from `monorepo/packages/ui`:
```none
cd ./packages/ui
pnpm remove tailwindcss @tailwindcss/vite
cd ./../../
```

In light of this, the `packages/ui/styles/index.css` also needs to be modified, since it no longer needs to reference TailwindCSS. However, the `@source` must still be kept, and then `index.css` should be imported into the application, into `globals.css`. TailwindCSS is able to detect its own special directives such as `@theme`, `@source`, etc., and it can apply them even through imports. But `@import "tailwindcss";` is only needed in the final project.

* [Declare independent `@source`s manually for every component](https://stackoverflow.com/q/79799492/15167500)

**packages/ui/package.json**
```json
{
  "name": "@monorepo/ui",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./styles/index.css" // instead of generated CSS
  },
  "files": [
    "dist"
  ],
  // ...
}
```

**packages/ui/src/index.ts**
```js
// Export all components
export { default as Button } from './Button';
export { default as Input } from './Input';
```

**packages/ui/styles/index.css**
```css
@source "./../src"; /* added packages/ui/src to sources */
```

**app/styles/globals.css**
```css
@import "tailwindcss";
@import "@monorepo/ui/styles"; /* added UI package source (not generated) CSS */

@source "./../src"; /* added app/src to sources */
```

This way, the final generation is handled by the app, and it receives the necessary extra `@source` declaration via `packages/ui/styles/index.css`. However, here the declaration applies to the entire folder, so it considers all component utilities. But there will be no duplication if, for example, both the UI package and the app use the `bg-amber-300` utility; in this case, the required CSS class is included only once in the generated CSS, whereas originally it would have been included twice due to separate generation in the UI package and the app.

### Separated `@source` for every components

* [Ship independent `@source`s by package for every component](https://stackoverflow.com/q/79799492/15167500)

In order for TailwindCSS to only consider the UI components actually used by the app, separate sources must be defined for each component. To do this, you must first remove the global `@source` pointing to `packages/ui/src` from `index.css`. It is worth keeping index.css so that you can apply global TailwindCSS configurations for the UI package, for example, declaring colors with `@theme`, etc.

**packages/ui/styles/index.css**
```css
@theme {
  /* ... */
}
```

Then, an `@source` declaration must be provided individually for each component, in separate CSS files.

**packages/ui/src/Button.tsx** (it includes the declaration of your component; I won't go into details)<br>
**packages/ui/src/button.css** (package; related for src - do not include other CSS code)
```css
@source "./Button.tsx";
```

**packages/ui/src/Input.tsx** (it includes the declaration of your component; I won't go into details)<br>
**packages/ui/src/input.css** (package; related for src - do not include other CSS code)
```css
@source "./Input.tsx";
```

The package needs to provide the exports properly in its `package.json`:
```json
{
  "name": "@monorepo/ui",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./styles": "./styles/index.css",
    "./styles/button": "./src/button.css",
    "./styles/input": "./src/input.css"
  },
  "files": [
    "dist"
  ],
}
```

And in the final project where the package is used, you can now reference individual components much more cleanly, even manually if needed:

**app/styles/globals.css**
```css
@import "tailwindcss";

/* Declare source for my package */
@import "@monorepo/ui/styles/button";

/* If you use multiple components, each one needs to be added individually */
@import "@monorepo/ui/styles/input";
@import "@monorepo/ui/styles/select";
/* ... */
```

### Automated updating of `package.json` exports (packages/ui)

Keeping the exports up to date can work manually, but it may be practical to automate the process.

**packages/ui/scripts/update-css-exports.js**
```js
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { glob } from 'glob';
import { basename } from 'path';

// Find all components
const components = glob.sync('src/*.tsx');
const exports = {};

components.forEach(file => {
  const name = basename(file, '.tsx');
  const nameLower = name.toLowerCase();
  const cssFile = `src/${nameLower}.css`;
  
  // Add CSS export
  exports[`./styles/${nameLower}`] = `./${cssFile}`;
  
  // Check if CSS file exists
  if (! existsSync(cssFile)) {
    console.log(`📝 Creating missing CSS file: ${cssFile}`);
    
    // Create CSS file with @source directive
    const cssContent = `@source "./${name}.tsx";\n`;
    writeFileSync(cssFile, cssContent, 'utf-8');
  } else {
    console.log(`✅ CSS file already exists: ${cssFile}`);
  }
});

// Read package.json
const pkgPath = 'package.json';
const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));

// Update exports (preserve existing exports)
pkg.exports = {
  ".": pkg.exports?.["."] || {
    "import": "./dist/index.js",
    "types": "./dist/index.d.ts"
  },
  "./styles": pkg.exports?.["./styles"] || "./styles/index.css",
  ...exports
};

// Save package.json formatted
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf-8');

console.log(`\n✨ Updated package.json with ${Object.keys(exports).length} component style exports`);
console.log('📦 Exports:', Object.keys(exports).join(', '));
```

**packages/ui/package.json**
```json
{
  "scripts": {
    "update-css-exports": "node scripts/update-css-exports.js",
  }
}
```

#### Extra: automated updating `index.ts` export declarations (packages/ui)

Similar to the previous CSS exports, I would also generate `index.ts` automatically, saving a bit of work. This is not part of the question, so I won't include it in the answer.

### Automated updating of `globals.css` component imports (app)

Currently, the imports of components need to be maintained manually in the project, but this can also be automated. You can detect which `@monorepo/ui` components have been used at least once and generate the corresponding `components.css` (an automatically generated file), which can then be used in `globals.css`.

**app/scripts/update-css-imports.js**
```js
import { writeFileSync, readFileSync } from 'fs';
import { glob } from 'glob';
import path from 'path';

// Find all TSX/JSX files in the app
const appFiles = glob.sync('src/**/*.{tsx,jsx,ts,js}');

// Set to store unique component names
const usedComponents = new Set();

// Regex to find imports from @monorepo/ui
const importRegex = /import\s+{([^}]+)}\s+from\s+['"]@monorepo\/ui['"]/g;
const componentRegex = /\b([A-Z][a-zA-Z0-9]*)\b/g;

console.log('🔍 Scanning app files for @monorepo/ui components...\n');

appFiles.forEach(file => {
  const content = readFileSync(file, 'utf-8');
  const matches = [...content.matchAll(importRegex)];
  
  matches.forEach(match => {
    const importedItems = match[1];
    const components = [...importedItems.matchAll(componentRegex)];
    
    components.forEach(comp => {
      const componentName = comp[1];
      usedComponents.add(componentName);
      console.log(`  ✓ Found: ${componentName} in ${path.relative(process.cwd(), file)}`);
    });
  });
});

if (usedComponents.size === 0) {
  console.log('⚠️ No @monorepo/ui components found in app');
  
  // Create empty file with comment
  const emptyContent = `/* No @monorepo/ui components detected */\n`;
  writeFileSync('/styles/components.css', emptyContent, 'utf-8');
  
  console.log('\n📝 Created empty styles/components.css');
  process.exit(0);
}

// Sort components alphabetically
const sortedComponents = Array.from(usedComponents).sort();

// Generate CSS content
let cssContent = '/* Auto-generated file - DO NOT EDIT MANUALLY */\n';
cssContent += '/* Run: pnpm update-css-imports to update this file */\n\n';
cssContent += '/* Declare source for @monorepo/ui components */\n';

sortedComponents.forEach((component, index) => {
  const componentLower = component.toLowerCase();
  cssContent += `@import "@monorepo/ui/styles/${componentLower}";\n`;
});

// Write to file
const outputPath = 'styles/components.css';
writeFileSync(outputPath, cssContent, 'utf-8');

console.log(`\n✨ Generated ${outputPath} with ${sortedComponents.length} components:`);
console.log(`📦 Components: ${sortedComponents.join(', ')}`);
```

**app/package.json**
```json
{
  "scripts": {
    "update-css-imports": "node scripts/update-css-imports.js",
  }
}
```

Result will be:

**app/styles/components.css** (auto-generated file)
```css
/* Auto-generated file - DO NOT EDIT MANUALLY */
/* Run: pnpm generate-imports to update this file */

/* Declare source for @monorepo/ui components */
@import "@monorepo/ui/styles/button";
@import "@monorepo/ui/styles/input";
@import "@monorepo/ui/styles/select";
```

And can use it:

**app/styles/globals.css** (your main CSS file)
```css
@import "tailwindcss";
@import "./components.css";

@source "./../src";
```

### Completely removing the bundler (Vite) from `packages/ui`

And since you no longer need to generate TailwindCSS, and Vite currently serves no other purpose, it’s worth considering whether it is really necessary in `packages/ui`.
