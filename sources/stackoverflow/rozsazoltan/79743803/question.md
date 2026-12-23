# Stack Overflow Question 79743803

- Question ID: 79743803
- Title: Trying to create a trail effect when the mouse pointer moves
- URL: https://stackoverflow.com/questions/79743803/trying-to-create-a-trail-effect-when-the-mouse-pointer-moves
- Question author: Raihan89
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to create a mouse "trail" effect on mouse movements.

**Expected result:**<br>
A example short (video) example provided below:

https://drive.google.com/file/d/1ut8fWVrc7dsY1qboVxEUz-ZpI5RTdiq3/preview

**What I've tried:**<br>
I have tried to make the animation with HTML, CSS, Tailwind, JavaScript. But the animation is not like the animation I want. What should I change in my below code to make it work?

here is the code I tried:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Neon Cursor Slice</title>
      <script src="https://cdn.tailwindcss.com"></script>
      <style>
        body {
          background: #0a0a0a; /* black for neon contrast */
          overflow: hidden;
          margin: 0;
        }
        canvas {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 50;
        }
      </style>
    </head>
    <body>
      <h1 class="text-white text-4xl text-center pt-20">Neon Cursor Slice ⚡</h1>
      <canvas id="cursorSlice"></canvas>

      <script>
        const canvas = document.getElementById("cursorSlice");
        const ctx = canvas.getContext("2d");

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let mouse = { x: 0, y: 0 };
        let trail = [];

        window.addEventListener("resize", () => {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        });

        document.addEventListener("mousemove", (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
          trail.push({ x: mouse.x, y: mouse.y, time: Date.now() });
        });

        function animate() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          const now = Date.now();

          // Rainbow gradient for neon slice
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          gradient.addColorStop("0", "#ff00ff");
          gradient.addColorStop("0.25", "#00ffff");
          gradient.addColorStop("0.5", "#00ff00");
          gradient.addColorStop("0.75", "#ffff00");
          gradient.addColorStop("1", "#ff0000");

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2; // thinner slice
          ctx.lineCap = "round";

          // Glow effect
          ctx.shadowColor = "#00ffff";
          ctx.shadowBlur = 20;

          ctx.beginPath();
          for (let i = 0; i < trail.length; i++) {
            const point = trail[i];
            const age = now - point.time;

            if (age > 800) {
              trail.splice(i, 1);
              i--;
              continue;
            }

            if (i === 0) {
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
          ctx.stroke();

          requestAnimationFrame(animate);
        }

        animate();
      </script>
    </body>
    </html>

<!-- end snippet -->
