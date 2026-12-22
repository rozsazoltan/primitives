# Stack Overflow Question 79498533

- Question ID: 79498533
- Title: Tailwind CSS npx command not working—No output, no errors
- URL: https://stackoverflow.com/questions/79498533/tailwind-css-npx-command-not-working-no-output-no-errors
- Question author: Likith
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I installed Tailwind CSS in my project using:
```
npm install tailwindcss postcss autoprefixer
```
It installed successfully, and I can see it listed when I run:
```
npm list tailwindcss

frontend@1.0.0 /home/jinx/cloud-project/frontend
└── tailwindcss@4.0.12
```
However, when I try to check the version or initialize Tailwind, I get no output and no errors:
```
npx tailwindcss -v
npx tailwindcss init -p
```
I Tried:

- Checking the `node_modules/.bin` directory

    ```
    ls -l node_modules/.bin | grep tailwindcss
    ```
    No tailwindcss binary found.

- Reinstalling Tailwind CSS

    ```
    rm -rf node_modules package-lock.json  
    npm install tailwindcss postcss autoprefixer
    ```
    Still, the same issue.

- Checking Node.js and npm versions

    ```
    node -v  # v20.18.3  
    npm -v   # 10.8.2  
    ```

- Trying npx without installation

    ```
    npx --no-install tailwindcss -v
    ```
    No output.

- Checking PATH issues

    When I run:
    ```
    echo $PATH
    ```
    I see that `/bin:/usr/bin` is missing, which might be causing `ls` and `grep` errors.

Expected Behavior:
```
npx tailwindcss -v  # should print the Tailwind CSS version.
npx tailwindcss init -p  # should generate a tailwind.config.js file.
```
Actual Behavior:

No output, no error messages.

What could be causing this issue, and how can I fix it?
