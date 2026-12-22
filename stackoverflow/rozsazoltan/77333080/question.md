# Stack Overflow Question 77333080

- Question ID: 77333080
- Title: flashlight effect with custom cursor img
- URL: https://stackoverflow.com/questions/77333080/flashlight-effect-with-custom-cursor-img
- Question author: Adrian
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to make a flashlight effect that will reveal a content inside a black box. So a flashlight should be a circle centered in place of a cursor and bigger than my custom img cursor which is also centered (exactly like in the current solution). The issue is that I cannot achieve the reveal of a content functionality and ended up with that `radial-gradient` css property which does nothing in case of revealing. Made it to visualize how it should look like. Could anyone help?

This is a reproduction of my code. The img in place of a cursor is random but normally it would be a flashlight img. 

Link to a sandbox - https://codesandbox.io/s/javascript-forked-6v9rcm?file=/src/index.js

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const box = document.querySelector(".box");

    const customCursor = document.createElement("img");
    customCursor.className = "custom-cursor";
    customCursor.src = "https://picsum.photos/50";

    const flashLight = document.createElement("div");
    flashLight.className = "flashlight";

    box.appendChild(customCursor);
    box.appendChild(flashLight);

    box.addEventListener("mousemove", (e) => {
      const rect = box.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      customCursor.style.display = "block";
      flashLight.style.display = "block";

      customCursor.style.left = `${x - customCursor.width / 2}px`;
      customCursor.style.top = `${y - customCursor.height / 2}px`;

      flashLight.style.left = `${x - flashLight.offsetWidth / 2}px`;
      flashLight.style.top = `${y - flashLight.offsetHeight / 2}px`;
    });

    box.addEventListener("mouseleave", () => {
      customCursor.style.display = "none";
      flashLight.style.display = "none";
    });


<!-- language: lang-css -->

    body {
      font-family: sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .box {
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: none;
      width: 100%;
      padding: 5rem;
      background-color: #000;
      overflow: hidden;
      position: relative;
    }

    .custom-cursor {
      width: 50px;
      height: 50px;
      position: absolute;
      display: none;
      z-index: 999;
      pointer-events: none;
    }
    .flashlight {
      border-radius: 50%;
      width: 200px;
      height: 200px;
      background-image: radial-gradient(
        circle,
        rgba(255, 255, 255, 0.8) 0%,
        rgba(255, 255, 255, 0) 100%
      );
      position: absolute;
    }


<!-- language: lang-html -->

    <!DOCTYPE html>
    <html>
      <head>
        <title>Parcel Sandbox</title>
        <meta charset="UTF-8" />
      </head>

      <body>
        <div id="app">
          <div class="box"><h1>Light</h1></div>
        </div>

        <script src="src/index.js"></script>
      </body>
    </html>


<!-- end snippet -->
