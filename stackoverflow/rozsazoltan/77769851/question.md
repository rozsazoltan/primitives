# Stack Overflow Question 77769851

- Question ID: 77769851
- Title: NextJS - Most Tailwind classes work... but not all
- URL: https://stackoverflow.com/questions/77769851/nextjs-most-tailwind-classes-work-but-not-all
- Question author: Enrique Moreno Tent
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have this weird case where classes like `w-1/2` work, but `w-1/3` wont, despite [being documented][1].

This is my code:

```html
<thead>
  <tr>
    <th class="px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-1/4">Invoice Number</th>
    <th class="px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-1/4">Customer</th>
    <th class="px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-1/4">Status</th>
    <th class="px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-1/4">Amount Due</th>
    <th class="px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-1/4">Actions</th>
  </tr>
</thead>
```

I know that they are not even being applied looking at the dev tools.

[![enter image description here][2]][2]

Checking the CSS file on `.next/static/css/` I can also see that the class is missing.

[![enter image description here][3]][3]

I am not sure what to do anymore. Here are the relevant config files.

**package.json**
```json
{
  "name": "biller",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "js-cookie": "^3.0.5",
    "next": "14.0.4",
    "react": "^18",
    "react-dom": "^18"
  },
  "devDependencies": {
    "autoprefixer": "^10.0.1",
    "eslint": "^8",
    "eslint-config-next": "14.0.4",
    "postcss": "^8",
    "tailwindcss": "^3.3.0"
  }
}
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/context/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/utils/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/hooks/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {},
	},
	plugins: [],
};
```

All the paths inside my `src` folder are covered, so that cannot be it.

**UPDATE**

I figured out part of it. Apparently it is due to the fact that I am not "hardcoding" the way that the class render on the JSX, but instead I am doing this:

```js
// "witdth" prop is optional. Can have values like "1/2", "1/3", "1/4", etc.
export const TH = ({ children, width }) => {
	const widthClass = width ? `w-${width}` : '';
	return (
		<th
			className={`px-5 py-3 border-b-2 border-gray-300 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider ${widthClass}`}
		>
			{children}
		</th>
	);
};
```

Apparently it will only be included if it is hardcoded. This sucks... is there a way to prevent this??

  [1]: https://tailwindcss.com/docs/width
  [2]: https://i.sstatic.net/uTs9g.png
  [3]: https://i.sstatic.net/PcR1S.png
