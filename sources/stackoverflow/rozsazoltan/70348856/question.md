# Stack Overflow Question 70348856

- Question ID: 70348856
- Title: Error: PostCSS plugin tailwindcss requires PostCSS 8(update v2 to v3)
- URL: https://stackoverflow.com/questions/70348856/error-postcss-plugin-tailwindcss-requires-postcss-8update-v2-to-v3
- Question author: MAGICK
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to update tailwindcss v2 to v3(I am using ReactJs). I have installed the latest version of autoprefixer, tailwindcss and postcss.
This is the error: 

> ./src/index.css
> (./node_modules/css-loader/dist/cjs.js??ref--5-oneOf-4-1!./node_modules/postcss-loader/src??postcss!./src/index.css) Error: PostCSS plugin tailwindcss requires PostCSS 8. Migration guide
> for end-users:
> https://github.com/postcss/postcss/wiki/PostCSS-8-for-end-users

These are my dependencies: 

    "dependencies": {
        "@babel/core": "^7.13.0",
        "@craco/craco": "^6.4.3",
        "@testing-library/jest-dom": "^5.14.1",
        "@testing-library/react": "^11.2.7",
        "@testing-library/user-event": "^12.8.3",
        "@types/jest": "^27.0.3",
        "@types/node": "^16.11.11",
        "@types/react": "^17.0.37",
        "@types/react-dom": "^17.0.11",
        "autoprefixer": "^10.0.2",
        "postcss": "^8.4.5",
        "react": "^17.0.2",
        "react-dom": "^17.0.2",
        "react-player": "^2.9.0",
        "react-router-dom": "^5.3.0",
        "react-scripts": "4.0.3",
        "react-youtube": "^7.13.1",
        "tailwindcss": "^3.0.2",
        "typescript": "^4.5.2",
        "web-vitals": "^1.1.2"
      },
