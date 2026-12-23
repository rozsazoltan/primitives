# Stack Overflow Question 79498186

- Question ID: 79498186
- Title: Tailwind Installing error with internal server error with postcss config
- URL: https://stackoverflow.com/questions/79498186/tailwind-installing-error-with-internal-server-error-with-postcss-config
- Question author: Dipesh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

![image of error in vs code](https://i.sstatic.net/fVjAgw6t.png)
  
I'm completely new to Tailwind. 

I'm trying to install it with the cli method, but I am unable to install or configure it. I don't know why the not here isn't installed properly. 

The first step I have done is:

```
npm install -D tailwindcss postcss autoprefixer
```

and then I install the vite for every time loading:

```
npm install vite
```
then with the npx method, I am unable to create a postcss and tailwind.config file. so I manually created it. 
postcss.config.js:

```
    module.exports = {
      plugins: {
        tailwindcss: {},
        autoprefixer: {},
      },
    }
```

 and the tailwind.config.js:

```
module.exports = {

      content: ["*"],
      theme: {
        extend: {},
      },
      plugins: [],
    }
```

Now when I run the server with npm run start, it shows an error like this:

```
    [vite] Internal server error: Failed to load PostCSS config (searchPath: C:/Users/DIPESH/Downloads/Project/Brand New Tailwind): [SyntaxError] Invalid or unexpected token
    C:\Users\DIPESH\Downloads\Project\Brand New Tailwind\ postcss.config.js:1
    ��m
    
    
    SyntaxError: Invalid or unexpected token
        at wrapSafe (node:internal/modules/cjs/loader:1469:18)
        at Module._compile (node:internal/modules/cjs/loader:1491:20)
        at Object..js (node:internal/modules/cjs/loader:1689:10)
        at Module.load (node:internal/modules/cjs/loader:1318:32)
        at Function._load (node:internal/modules/cjs/loader:1128:12)
        at TracingChannel.traceSync (node:diagnostics_channel:315:14)
        at wrapModuleLoad (node:internal/modules/cjs/loader:218:24)
        at cjsLoader (node:internal/modules/esm/translators:263:5)
        at ModuleWrap.<anonymous> (node:internal/modules/esm/translators:196:7)
        at ModuleJob.run (node:internal/modules/esm/module_job:268:25)
      Plugin: vite:css
      File: C:/Users/DIPESH/Downloads/Project/Brand New Tailwind/style.css?direct
```

Can you help me to find the error? I am new, so your help would be appreciated.
