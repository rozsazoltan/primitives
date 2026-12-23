# Stack Overflow Question 76342959

- Question ID: 76342959
- Title: Tailwindcss in webpack configuration not getting applied
- URL: https://stackoverflow.com/questions/76342959/tailwindcss-in-webpack-configuration-not-getting-applied
- Question author: infodev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In developping an outlook add-in.

I would add tailwind to it, here's [the tuto][1] that I'm following 



In **package.json** I get these scripts

    "scripts": {
        "build": "webpack --mode production",
        "build:dev": "webpack --mode development",
        "dev-server": "webpack serve --mode development",
         ...
      },

then in **webpack.config.js**


    const config = {
        devtool: "source-map",
        entry: {
          polyfill: ["core-js/stable", "regenerator-runtime/runtime"],
          vendor: ["react", "react-dom", "core-js", "@fluentui/react"],
          taskpane: ["react-hot-loader/patch", "./src/taskpane/index.tsx", "./src/taskpane/taskpane.html"],
          commands: "./src/commands/commands.ts",
        },
        output: {
          clean: true,
        },
        resolve: {
          extensions: [".ts", ".tsx", ".html", ".js"],
        },
        module: {
          rules: [
            {
              test: /\.css$/i,
              include: '/src',
              use: ['style-loader', 'css-loader', 'postcss-loader'],
            },
            {
              test: /\.ts$/,
              exclude: /node_modules/,
              use: {
                loader: "babel-loader",
                options: {
                  presets: ["@babel/preset-typescript"],
                },
              },
            },
            {
              test: /\.tsx?$/,
              exclude: /node_modules/,
              use: ["react-hot-loader/webpack", "ts-loader"],
            },
            {
              test: /\.html$/,
              exclude: /node_modules/,
              use: "html-loader",
            },
            {
              test: /\.(png|jpg|jpeg|gif|ico)$/,
              type: "asset/resource",
              generator: {
                filename: "assets/[name][ext][query]",
              },
            },
          ],
        },
        plugins: [
          ...
          }),
          new HtmlWebpackPlugin({
            filename: "taskpane.html",
            template: "./src/taskpane/taskpane.html",
            chunks: ["taskpane", "vendor", "polyfills"],
          }),
          new HtmlWebpackPlugin({
            filename: "commands.html",
            template: "./src/commands/commands.html",
            chunks: ["commands"],
          }),
          new webpack.ProvidePlugin({
            Promise: ["es6-promise", "Promise"],
          }),
        ],
        devServer: {
          hot: true,
          headers: {
            "Access-Control-Allow-Origin": "*",
          },
          server: {
            type: "https",
            options: env.WEBPACK_BUILD || options.https !== undefined ? options.https : await getHttpsOptions(),
          },
          port: process.env.npm_package_config_dev_server_port || 3000,
        },
      };

In **postcss.config.js**: 

    const tailwindcss = require('tailwindcss');
    module.exports = {
      plugins: [
        'postcss-preset-env',
        tailwindcss
      ],
    };

and finally the **tailwind.config.js**


/** @type {import('tailwindcss').Config} */

    module.exports = {
      content: ['./dist/*.html'],
        theme: {
        extend: {},
      },
      plugins: [],
    };


When I try to apply a tailwind css class nothing is happening , and also when I check in devTools if tailwind css colors tokens are imported for exemple I don't see anything.

I import tailwind components in index.css

    @tailwind base;
    @tailwind components;
    @tailwind utilities;

Then webpack generates me these imports in taskpane.html

    <link href="bd3fc3e614edb4896e6a.css" rel="stylesheet" />
    <script defer="defer" src="vendor.js"></script>
    <script defer="defer" src="taskpane.js"></script>


When I run my app using `npm run dev-server`
I don't see the classes get applied to html.

I think that tailwind is not importing them in css file

[![enter image description here][2]][2]

Here's my project folders configuration : 


[![enter image description here][3]][3]


Don't hesitate if you want to see other files contents.


  [1]: https://gist.github.com/bradtraversy/1c93938c1fe4f10d1e5b0532ae22e16a
  [2]: https://i.sstatic.net/Y99G8.png
  [3]: https://i.sstatic.net/ax4qc.png
